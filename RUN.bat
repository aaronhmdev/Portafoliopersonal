@echo off
REM ========================================
REM 🚀 GUIA RAPIDA PARA EJECUTAR TU PORTAFOLIO
REM ========================================

echo.
echo Navegando a la carpeta del cliente...
cd client

echo.
echo 📦 Instalando dependencias...
call npm install

echo.
echo ✨ Iniciando servidor...
call npm run dev

echo.
echo ==========================================
echo ✅ ¡Tu portafolio está ejecutándose!
echo 🌐 Abre: http://localhost:5173
echo ==========================================
echo.
echo 💡 Consejos:
echo - Agrega tus certificados en: client\public\certificates\
echo - Edita tus habilidades en: client\src\components\SkillsEnhanced.tsx
echo - Modifica tus certificados en: client\src\components\CertificatesEnhanced.tsx
echo - Cambia el tema con el botón de Sol/Luna en la navegación
echo ==========================================
pause
