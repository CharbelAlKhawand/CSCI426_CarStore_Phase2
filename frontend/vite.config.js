import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/CSCI426_CarStore_Phase2/',
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})