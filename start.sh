#!/usr/bin/env bash
set -e
echo "=========================================================="
echo "    Starting EduMotion AI (LessonForge) Production Server..."
echo "    Running on: http://localhost:3000"
echo "=========================================================="
npm run build && npm start
