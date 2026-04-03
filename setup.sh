#!/bin/bash

# Scripts de desarrollo

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}🚀 Iniciando instalación del portafolio...${NC}"

# Verificar si Node está instalado
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js no está instalado${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Node.js detectado: $(node -v)${NC}"

# Instalar dependencias raíz
echo -e "${YELLOW}📦 Instalando dependencias...${NC}"
npm install

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Dependencias instaladas correctamente${NC}"
else
    echo -e "${RED}❌ Error instalando dependencias${NC}"
    exit 1
fi

# Verificar .env
if [ ! -f .env ]; then
    echo -e "${YELLOW}⚠️  .env no encontrado, creando desde .env.example...${NC}"
    cp .env.example .env
    echo -e "${YELLOW}⚠️  Por favor, edita .env con tus credenciales SMTP${NC}"
fi

echo -e "${GREEN}✓ ¡Instalación completa!${NC}"
echo -e "${GREEN}📝 Próximos pasos:${NC}"
echo -e "   1. Edita .env con tus credenciales SMTP"
echo -e "   2. Ejecuta: ${YELLOW}npm run dev${NC}"
echo -e "   3. Abre: http://localhost:5173"
