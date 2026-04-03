#!/bin/bash

# ========================================
# 🚀 GUÍA RÁPIDA PARA EJECUTAR TU PORTAFOLIO
# ========================================

# Paso 1: Ir a la carpeta del cliente
cd client

# Paso 2: Instalar dependencias
echo "📦 Instalando dependencias..."
npm install

# Paso 3: Iniciar servidor de desarrollo
echo "✨ Iniciando servidor..."
npm run dev

# El portafolio estará disponible en: http://localhost:5173

echo ""
echo "=========================================="
echo "✅ ¡Tu portafolio está ejecutándose!"
echo "🌐 Abre: http://localhost:5173"
echo "=========================================="
echo ""
echo "💡 Consejos:"
echo "- Agrega tus certificados en: client/public/certificates/"
echo "- Edita tus habilidades en: client/src/components/SkillsEnhanced.tsx"
echo "- Modifica tus certificados en: client/src/components/CertificatesEnhanced.tsx"
echo "- Cambia el tema con el botón de Sol/Luna en la navegación"
echo "=========================================="
