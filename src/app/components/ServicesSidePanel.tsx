"use client";

import React, { useState } from 'react';

interface Service {
  title: string;
  price: string;
  description: string;
  icon: string;
}

interface Project {
  name: string;
  description: string;
  technology: string;
  url?: string;
}

const services: Service[] = [
  {
    title: "Machine Learning",
    price: "$75-125 USD/hora",
    description: "Modelos predictivos y análisis avanzado",
    icon: "🤖"
  },
  {
    title: "IA Generativa",
    price: "$85-150 USD/hora",
    description: "Chatbots y automatización inteligente",
    icon: "🧠"
  },
  {
    title: "Automatización",
    price: "$60-100 USD/hora",
    description: "Scripts y procesos automatizados",
    icon: "⚡"
  },
  {
    title: "Power BI",
    price: "$50-90 USD/hora",
    description: "Dashboards y visualización de datos",
    icon: "📊"
  },
  {
    title: "Consultoría",
    price: "$40-80 USD/hora",
    description: "Estrategia y transformación digital",
    icon: "💼"
  }
];

const featuredProjects: Project[] = [
  {
    name: "Machine Learning RRHH",
    description: "Predicción de rotación laboral con 94% precisión",
    technology: "Python • Random Forest",
    url: "https://github.com/Edwin1719/Machine-Learning-RRHH"
  },
  {
    name: "Robot Trading",
    description: "Automatización de operaciones financieras",
    technology: "Python • APIs Financieras",
    url: "https://github.com/Edwin1719/Robot_Trading"
  },
  {
    name: "Chat PDF",
    description: "Chat inteligente con documentos PDF",
    technology: "OpenAI • LangChain • RAG",
    url: "https://github.com/Edwin1719/Query_PDF"
  },
  {
    name: "File Converter",
    description: "Conversor universal de archivos",
    technology: "Python • Streamlit",
    url: "https://github.com/Edwin1719/File_Converter"
  }
];

export default function ServicesSidePanel() {
  const [activeTab, setActiveTab] = useState<'services' | 'portfolio' | 'contact'>('services');

  const openProject = (url?: string) => {
    if (url) {
      window.open(url, '_blank');
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header with Tabs */}
      <div className="p-4 border-b border-gray-100">
        <h3 className="text-lg font-semibold text-[#2c5472] mb-4">DATABiQ</h3>

        <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setActiveTab('services')}
            className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-all ${
              activeTab === 'services'
                ? 'bg-white text-[#2c5472] shadow-sm'
                : 'text-gray-600 hover:text-[#2c5472]'
            }`}
          >
            Servicios
          </button>
          <button
            onClick={() => setActiveTab('portfolio')}
            className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-all ${
              activeTab === 'portfolio'
                ? 'bg-white text-[#2c5472] shadow-sm'
                : 'text-gray-600 hover:text-[#2c5472]'
            }`}
          >
            Portfolio
          </button>
          <button
            onClick={() => setActiveTab('contact')}
            className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-all ${
              activeTab === 'contact'
                ? 'bg-white text-[#2c5472] shadow-sm'
                : 'text-gray-600 hover:text-[#2c5472]'
            }`}
          >
            Contacto
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'services' && (
          <div className="space-y-3">
            <h4 className="font-semibold text-[#2c5472] mb-4">Servicios Principales</h4>
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all duration-200 cursor-pointer hover:border-[#4a8bc2]"
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{service.icon}</span>
                  <div className="flex-1">
                    <h5 className="font-semibold text-[#2c5472] text-sm">{service.title}</h5>
                    <p className="text-xs text-gray-600 mt-1">{service.description}</p>
                    <p className="text-sm font-medium text-[#4a8bc2] mt-2">{service.price}</p>
                  </div>
                </div>
              </div>
            ))}

            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
              <p className="text-sm text-[#2c5472] font-medium">💡 Consulta gratuita</p>
              <p className="text-xs text-gray-600 mt-1">
                Primera consulta de 30 minutos sin costo para evaluar tu proyecto
              </p>
            </div>
          </div>
        )}

        {activeTab === 'portfolio' && (
          <div className="space-y-3">
            <h4 className="font-semibold text-[#2c5472] mb-4">Proyectos Destacados</h4>
            {featuredProjects.map((project, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all duration-200 cursor-pointer hover:border-[#4a8bc2]"
                onClick={() => openProject(project.url)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h5 className="font-semibold text-[#2c5472] text-sm">{project.name}</h5>
                    <p className="text-xs text-gray-600 mt-1">{project.description}</p>
                    <p className="text-xs text-[#4a8bc2] mt-2 font-medium">{project.technology}</p>
                  </div>
                  {project.url && (
                    <span className="text-gray-400 text-sm">🔗</span>
                  )}
                </div>
              </div>
            ))}

            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-xl">
              <p className="text-sm text-[#2c5472] font-medium">🚀 28+ Proyectos</p>
              <p className="text-xs text-gray-600 mt-1">
                Portfolio completo disponible en GitHub con código verificable
              </p>
            </div>
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="space-y-4">
            <h4 className="font-semibold text-[#2c5472] mb-4">Información de Contacto</h4>

            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <span className="text-xl">📧</span>
                <div>
                  <p className="text-sm font-medium text-[#2c5472]">Email</p>
                  <p className="text-xs text-gray-600">databiq29@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <span className="text-xl">📱</span>
                <div>
                  <p className="text-sm font-medium text-[#2c5472]">WhatsApp</p>
                  <p className="text-xs text-gray-600">+57 321 719 9749</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <span className="text-xl">🌐</span>
                <div>
                  <p className="text-sm font-medium text-[#2c5472]">LinkedIn</p>
                  <p className="text-xs text-gray-600">edwinquintero0329</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <span className="text-xl">📍</span>
                <div>
                  <p className="text-sm font-medium text-[#2c5472]">Ubicación</p>
                  <p className="text-xs text-gray-600">Pereira, Risaralda, Colombia</p>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-[#2c5472] text-white rounded-xl">
              <p className="text-sm font-medium">🎯 Edwin Quintero Alzate</p>
              <p className="text-xs opacity-90 mt-1">
                Ingeniero Industrial • Maestría en Big Data • 12+ años experiencia
              </p>
            </div>

            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-xl">
              <p className="text-xs text-[#2c5472] font-medium">
                💬 "Transforme datos complejos en soluciones estratégicas para su negocio"
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}