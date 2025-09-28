import { NextRequest, NextResponse } from 'next/server';

interface WebSearchRequest {
  query: string;
  max_results?: number;
  include_domains?: string[];
}

interface TavilySearchResult {
  title: string;
  url: string;
  content: string;
  score: number;
}

interface TavilyResponse {
  answer: string;
  results: TavilySearchResult[];
}

export async function POST(request: NextRequest) {
  try {
    const body: WebSearchRequest = await request.json();
    const { query, max_results = 5, include_domains } = body;

    if (!query) {
      return NextResponse.json(
        { error: 'Query is required' },
        { status: 400 }
      );
    }

    const tavilyApiKey = process.env.TAVILY_API_KEY;
    if (!tavilyApiKey) {
      return NextResponse.json(
        { error: 'TAVILY_API_KEY not configured' },
        { status: 500 }
      );
    }

    // Configurar parámetros de búsqueda para Tavily
    const searchParams = {
      query,
      max_results,
      search_depth: 'advanced',
      include_answer: true,
      include_raw_content: false,
      ...(include_domains && { include_domains })
    };

    // Llamada a la API de Tavily
    const response = await fetch('https://api.tavily.com/search', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${tavilyApiKey}`,
      },
      body: JSON.stringify(searchParams),
    });

    if (!response.ok) {
      throw new Error(`Tavily API error: ${response.status}`);
    }

    const tavilyData: TavilyResponse = await response.json();

    // Formatear respuesta
    const formattedResults = {
      query,
      answer: tavilyData.answer || '',
      results: tavilyData.results?.map(result => ({
        title: result.title,
        content: result.content,
        url: result.url,
        score: result.score
      })) || [],
      sources: tavilyData.results?.map(result => result.url) || [],
      timestamp: new Date().toISOString()
    };

    return NextResponse.json(formattedResults);

  } catch (error) {
    console.error('Error in web search:', error);
    return NextResponse.json(
      {
        error: 'Failed to perform web search',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

// Endpoint específico para tendencias de industria
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const industry = searchParams.get('industry') || 'data science';

  try {
    const query = `latest trends ${industry} 2024 market analysis`;

    const webSearchRequest: WebSearchRequest = {
      query,
      max_results: 3
    };

    // Reutilizar la lógica del POST
    const mockRequest = new Request(request.url, {
      method: 'POST',
      body: JSON.stringify(webSearchRequest),
      headers: { 'Content-Type': 'application/json' }
    });

    return POST(mockRequest as NextRequest);

  } catch (error) {
    console.error('Error getting industry trends:', error);
    return NextResponse.json(
      { error: 'Failed to get industry trends' },
      { status: 500 }
    );
  }
}