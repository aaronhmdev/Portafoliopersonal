#!/usr/bin/env node

/**
 * 🚀 QUICK START GUIDE
 * 
 * Este script configura rápidamente el portafolio para desarrollo local
 */

import { execSync } from 'child_process'
import fs from 'fs'
import path from 'path'

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
}

const log = {
  info: (msg) => console.log(`${colors.blue}ℹ${colors.reset} ${msg}`),
  success: (msg) => console.log(`${colors.green}✓${colors.reset} ${msg}`),
  warning: (msg) => console.log(`${colors.yellow}⚠${colors.reset} ${msg}`),
  error: (msg) => console.log(`${colors.red}✗${colors.reset} ${msg}`),
  title: (msg) => console.log(`\n${colors.bright}${colors.cyan}${msg}${colors.reset}`),
}

function run(command, message) {
  try {
    log.info(message || `Ejecutando: ${command}`)
    execSync(command, { stdio: 'inherit' })
    return true
  } catch (error) {
    log.error(`Error: ${error.message}`)
    return false
  }
}

async function main() {
  log.title('🚀 Configuración del Portafolio Full Stack')

  // Verificar Node.js
  log.info('Verificando Node.js...')
  try {
    const nodeVersion = execSync('node -v', { encoding: 'utf-8' }).trim()
    log.success(`Node.js ${nodeVersion} detectado`)
  } catch (error) {
    log.error('Node.js no está instalado')
    process.exit(1)
  }

  // Crear .env si no existe
  log.title('📝 Verificando configuración')
  if (!fs.existsSync('.env')) {
    log.warning('.env no encontrado')
    if (fs.existsSync('.env.example')) {
      fs.copyFileSync('.env.example', '.env')
      log.success('.env creado desde .env.example')
      log.warning('Por favor, edita .env con tus credenciales SMTP')
    }
  } else {
    log.success('.env encontrado')
  }

  // Instalar dependencias
  log.title('📦 Instalando dependencias')
  if (!run('npm install', 'Instalando paquetes...')) {
    process.exit(1)
  }

  log.title('✨ ¡Configuración completada!')
  log.info('Próximos pasos:')
  console.log(`
  1. ${colors.cyan}Edita el archivo .env${colors.reset}
     - Agrega tus credenciales SMTP
     - Actualiza tu email de contacto

  2. ${colors.cyan}Personaliza tu información${colors.reset}
     - Edita client/src/config.ts
     - Actualiza componentes en client/src/components/

  3. ${colors.cyan}Inicia el desarrollo${colors.reset}
     npm run dev

  4. ${colors.cyan}Abre en tu navegador${colors.reset}
     http://localhost:5173

  ${colors.yellow}Recursos útiles:${colors.reset}
  - README.md - Documentación completa
  - DEPLOYMENT.md - Guía de deploy
  - CONTRIBUTING.md - Contribuciones
  `)
}

main().catch((error) => {
  log.error(error.message)
  process.exit(1)
})
