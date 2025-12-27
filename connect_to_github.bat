@echo off
echo ==========================================
echo   Connecting Gramercy Bagels to GitHub
echo ==========================================

:: Check if git is installed
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Git is not installed or not in your PATH.
    echo Please install Git for Windows from: https://git-scm.com/download/win
    echo After installing, close and reopen this window (or restart your computer) and run this script again.
    pause
    exit /b
)

echo [1/6] Initializing Git repository...
if not exist .git (
    git init
) else (
    echo     (Repo already initialized)
)

echo [2/6] Adding files...
git add .
:: Unstage the script itself so it's not committed if you don't want it, but usually fine to include.

echo [3/6] Committing changes...
git commit -m "Complete B2B Bagel Shop App - Functionality Audit Passed"

echo [4/6] Renaming branch to main...
git branch -M main

echo [5/6] Adding remote origin...
:: Remove old origin just in case to avoid errors
git remote remove origin 2>nul
git remote add origin https://github.com/frad6979-rgb/Bagle-Shop-Samples.git

echo [6/6] Pushing to GitHub...
echo.
echo NOTE: A browser window may open asking you to sign in to GitHub.
echo.
git push -u origin main

if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Push failed. 
    echo Common reasons:
    echo  - You are not logged in (check the browser window).
    echo  - You don't have permission to write to this repository.
    echo  - The repository directory doesn't exist on GitHub yet.
) else (
    echo.
    echo [SUCCESS] Code is now live at: https://github.com/frad6979-rgb/Bagle-Shop-Samples
)

pause
