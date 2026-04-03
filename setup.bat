@echo off
REM Scripts de desarrollo para Windows

echo.
echo 🚀 Iniciando instalacion del portafolio...
echo.

REM Verificar si Node está instalado
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js no está instalado
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo ✓ Node.js detectado: %NODE_VERSION%

REM Instalar dependencias
echo.
echo 📦 Instalando dependencias...
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo ❌ Error instalando dependencias
    pause
    exit /b 1
)

echo ✓ Dependencias instaladas correctamente

REM Verificar .env
if not exist .env (
    echo.
    echo ⚠️  .env no encontrado, creando desde .env.example...
    copy .env.example .env
    echo ⚠️  Por favor, edita .env con tus credenciales SMTP
)

echo.
echo ✓ ¡Instalacion completa!
echo.
echo 📝 Próximos pasos:
echo    1. Edita .env con tus credenciales SMTP
echo    2. Ejecuta: npm run dev
echo    3. Abre: http://localhost:5173
echo.
pause
