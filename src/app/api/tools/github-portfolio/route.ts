import { NextRequest, NextResponse } from 'next/server';

interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  created_at: string;
  updated_at: string;
  topics: string[];
}

interface ProjectDetails {
  name: string;
  description: string;
  url: string;
  main_language: string;
  languages: string[];
  stars: number;
  forks: number;
  created_at: string;
  updated_at: string;
  topics: string[];
}

const GITHUB_USERNAME = 'Edwin1719';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action');
  const project = searchParams.get('project');
  const technology = searchParams.get('technology');

  try {
    const githubToken = process.env.GITHUB_TOKEN;
    const headers: HeadersInit = {
      'Accept': 'application/vnd.github.v3+json',
      'User-Agent': 'DATABiQ-Agent',
    };

    if (githubToken) {
      headers['Authorization'] = `token ${githubToken}`;
    }

    switch (action) {
      case 'overview':
        return await getPortfolioOverview(headers);
      case 'project-details':
        if (!project) {
          return NextResponse.json({ error: 'Project name is required' }, { status: 400 });
        }
        return await getProjectDetails(project, headers);
      case 'search-by-tech':
        if (!technology) {
          return NextResponse.json({ error: 'Technology is required' }, { status: 400 });
        }
        return await searchProjectsByTechnology(technology, headers);
      default:
        return await getPortfolioOverview(headers);
    }

  } catch (error) {
    console.error('Error in GitHub portfolio:', error);
    return NextResponse.json(
      {
        error: 'Failed to fetch GitHub portfolio data',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

async function getPortfolioOverview(headers: HeadersInit) {
  try {
    // Obtener información del usuario
    const userResponse = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { headers });
    if (!userResponse.ok) throw new Error('Failed to fetch user data');
    const userData = await userResponse.json();

    // Obtener repositorios
    const reposResponse = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
      { headers }
    );
    if (!reposResponse.ok) throw new Error('Failed to fetch repositories');
    const repos: GitHubRepo[] = await reposResponse.json();

    // Categorizar repositorios
    const categories = {
      machine_learning: repos.filter(repo =>
        /ml|machine|learning|modelo|predicti/i.test(repo.name + ' ' + (repo.description || ''))
      ),
      automation: repos.filter(repo =>
        /automation|scraping|bot|extract|automat/i.test(repo.name + ' ' + (repo.description || ''))
      ),
      visualization: repos.filter(repo =>
        /power|bi|visualization|dashboard|chart|graph/i.test(repo.name + ' ' + (repo.description || ''))
      ),
      artificial_intelligence: repos.filter(repo =>
        /ai|chatbot|gpt|llm|nlp|neural|deep/i.test(repo.name + ' ' + (repo.description || ''))
      )
    };

    // Proyectos destacados
    const featuredProjects = [
      'Machine-Learning-RRHH',
      'Robot_Trading',
      'Web_Scraping_ML',
      'Cluster_Clientes_POWER-BI',
      'Query_PDF',
      'File_Converter'
    ];

    const featured = repos
      .filter(repo => featuredProjects.includes(repo.name))
      .map(repo => ({
        name: repo.name,
        description: repo.description || 'Sin descripción',
        url: repo.html_url,
        stars: repo.stargazers_count,
        language: repo.language || 'N/A',
        updated: repo.updated_at
      }));

    // Análisis de tecnologías
    const techStack: { [key: string]: number } = {};
    repos.forEach(repo => {
      if (repo.language) {
        techStack[repo.language] = (techStack[repo.language] || 0) + 1;
      }
    });

    const sortedTech = Object.entries(techStack)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 10)
      .reduce((obj, [key, val]) => ({ ...obj, [key]: val }), {});

    const overview = {
      user_info: {
        login: userData.login,
        name: userData.name,
        bio: userData.bio,
        public_repos: userData.public_repos,
        followers: userData.followers,
        following: userData.following
      },
      total_repositories: repos.length,
      categories: {
        machine_learning: categories.machine_learning.length,
        automation: categories.automation.length,
        visualization: categories.visualization.length,
        artificial_intelligence: categories.artificial_intelligence.length
      },
      featured_projects: featured,
      technologies: sortedTech,
      last_updated: new Date().toISOString()
    };

    return NextResponse.json(overview);

  } catch (error) {
    throw new Error(`Portfolio overview error: ${error}`);
  }
}

async function getProjectDetails(projectName: string, headers: HeadersInit) {
  try {
    // Obtener datos del repositorio
    const repoResponse = await fetch(
      `https://api.github.com/repos/${GITHUB_USERNAME}/${projectName}`,
      { headers }
    );
    if (!repoResponse.ok) throw new Error('Repository not found');
    const repo: GitHubRepo = await repoResponse.json();

    // Intentar obtener el README
    let readmeContent = '';
    try {
      const readmeResponse = await fetch(
        `https://api.github.com/repos/${GITHUB_USERNAME}/${projectName}/readme`,
        { headers }
      );
      if (readmeResponse.ok) {
        const readmeData = await readmeResponse.json();
        readmeContent = atob(readmeData.content).substring(0, 1000); // Primeros 1000 caracteres
      }
    } catch (e) {
      readmeContent = 'README no disponible';
    }

    // Obtener lenguajes del proyecto
    const languagesResponse = await fetch(
      `https://api.github.com/repos/${GITHUB_USERNAME}/${projectName}/languages`,
      { headers }
    );
    const languages = languagesResponse.ok ? await languagesResponse.json() : {};

    const projectDetails: ProjectDetails = {
      name: repo.name,
      description: repo.description || 'Sin descripción',
      url: repo.html_url,
      main_language: repo.language || 'No detectado',
      languages: Object.keys(languages),
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      created_at: repo.created_at,
      updated_at: repo.updated_at,
      topics: repo.topics || []
    };

    return NextResponse.json({
      ...projectDetails,
      readme_preview: readmeContent
    });

  } catch (error) {
    throw new Error(`Project details error: ${error}`);
  }
}

async function searchProjectsByTechnology(technology: string, headers: HeadersInit) {
  try {
    const reposResponse = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`,
      { headers }
    );
    if (!reposResponse.ok) throw new Error('Failed to fetch repositories');
    const repos: GitHubRepo[] = await reposResponse.json();

    const matchingProjects = repos
      .filter(repo => {
        const searchText = (repo.name + ' ' + (repo.description || '') + ' ' + (repo.language || '')).toLowerCase();
        return searchText.includes(technology.toLowerCase());
      })
      .slice(0, 5) // Limitar a 5 resultados
      .map(repo => ({
        name: repo.name,
        description: repo.description || 'Sin descripción',
        url: repo.html_url,
        main_language: repo.language || 'No detectado',
        updated_at: repo.updated_at,
        stars: repo.stargazers_count
      }));

    return NextResponse.json(matchingProjects);

  } catch (error) {
    throw new Error(`Technology search error: ${error}`);
  }
}