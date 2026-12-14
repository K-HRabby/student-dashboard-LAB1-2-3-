@echo off
REM Downloads the hero cosplay avatar pictures into public\avatars
cd /d "%~dp0"
if not exist public\avatars mkdir public\avatars
curl.exe -L -s -S -A "StudentDashboardLab/1.0 (school project)" -o "public\avatars\ironman-1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Iron_Man_Cosplay_-_MCM_Comic_Con_2016_%%2827398644375%%29.jpg/330px-Iron_Man_Cosplay_-_MCM_Comic_Con_2016_%%2827398644375%%29.jpg"
curl.exe -L -s -S -A "StudentDashboardLab/1.0 (school project)" -o "public\avatars\ironman-2.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Iron_Man_Cosplay_at_2013_Phoenix_Comicon.jpg/330px-Iron_Man_Cosplay_at_2013_Phoenix_Comicon.jpg"
curl.exe -L -s -S -A "StudentDashboardLab/1.0 (school project)" -o "public\avatars\captain-america-1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Captain_America_cosplay_o.jpg/330px-Captain_America_cosplay_o.jpg"
curl.exe -L -s -S -A "StudentDashboardLab/1.0 (school project)" -o "public\avatars\captain-america-2.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Cosplay_of_Captain_America_at_GalaxyCon_Richmond_2020_%%2849666814497%%29.jpg/330px-Cosplay_of_Captain_America_at_GalaxyCon_Richmond_2020_%%2849666814497%%29.jpg"
curl.exe -L -s -S -A "StudentDashboardLab/1.0 (school project)" -o "public\avatars\thor-1.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Thor_Cosplay_Dagon_Con_2009.jpg/330px-Thor_Cosplay_Dagon_Con_2009.jpg"
curl.exe -L -s -S -A "StudentDashboardLab/1.0 (school project)" -o "public\avatars\thor-2.jpg" "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Thor_cosplay_%%2854108478924%%29.jpg/330px-Thor_cosplay_%%2854108478924%%29.jpg"
echo.
echo Done! Pictures saved in public\avatars
dir /b public\avatars
