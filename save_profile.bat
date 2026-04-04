@echo off
REM Helper script to save profile photo
echo.
echo ========================================
echo   Profile Photo Save Helper
echo ========================================
echo.
echo A Windows file dialog will open.
echo Please select your profile photo image file.
echo Supported formats: PNG, JPG, JPEG
echo.
echo When selected, it will be automatically
echo saved as profile.png in the public folder.
echo.
pause

REM Open file dialog using PowerShell
powershell -Command "& {[System.Reflection.Assembly]::LoadWithPartialName('System.windows.forms') | Out-Null; $OpenFileDialog = New-Object System.Windows.Forms.OpenFileDialog; $OpenFileDialog.Filter = 'Image Files (*.png;*.jpg;*.jpeg)|*.png;*.jpg;*.jpeg'; $OpenFileDialog.Title = 'Select Your Profile Photo'; if($OpenFileDialog.ShowDialog() -eq 'OK'){Copy-Item -Path $OpenFileDialog.FileName -Destination 'public\profile.png' -Force; Write-Host 'Profile photo saved successfully! Refresh your browser.' -ForegroundColor Green}else{Write-Host 'No file selected' -ForegroundColor Yellow}}"

echo.
echo Done! Refresh http://localhost:3000 to see the changes.
echo.
pause
