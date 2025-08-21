@echo off
echo Deploying Reelza.ai to GitHub and Vercel...
echo.

echo Step 1: Adding files to Git...
git add .

echo Step 2: Committing changes...
set /p commit_message=Enter commit message (or press Enter for default): 
if "%commit_message%"=="" set commit_message=Update Reelza.ai landing page

git commit -m "%commit_message%"

echo Step 3: Pushing to GitHub...
git push

echo.
echo Deployment complete! 
echo Your site will be automatically updated on Vercel.
echo.
pause
