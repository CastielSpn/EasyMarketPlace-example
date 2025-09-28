# Скрипт для создания резервной копии маркетплейса (PowerShell)
# Использование: .\create-backup.ps1

Write-Host "Creating marketplace backup..." -ForegroundColor Green

# Создаем папку backups если её нет
if (!(Test-Path "backups")) {
    New-Item -ItemType Directory -Name "backups" -Force | Out-Null
}

# Генерируем имя файла с датой и временем
$timestamp = Get-Date -Format "yyyy-MM-dd-HHmm"
$archiveName = "marketplace-backup-$timestamp.zip"
$dbBackupName = "dev-backup-$timestamp.db"

Write-Host "Creating project archive..." -ForegroundColor Yellow

# Создаем архив с основными файлами
$filesToArchive = @(
    "src",
    "prisma", 
    "public",
    "scripts",
    "*.json",
    "*.js",
    "*.ts", 
    "*.md",
    "*.mjs"
)

try {
    Compress-Archive -Path $filesToArchive -DestinationPath "backups\$archiveName" -Force
    Write-Host "Archive created: $archiveName" -ForegroundColor Green
} catch {
    Write-Host "Error creating archive: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

Write-Host "Creating database backup..." -ForegroundColor Yellow

# Копируем базу данных
if (Test-Path "prisma\dev.db") {
    Copy-Item "prisma\dev.db" "backups\$dbBackupName"
    Write-Host "Database copied: $dbBackupName" -ForegroundColor Green
} else {
    Write-Host "Database not found: prisma\dev.db" -ForegroundColor Yellow
}

Write-Host "Creating backup info..." -ForegroundColor Yellow

# Получаем размеры файлов
$archiveSize = [math]::Round((Get-Item "backups\$archiveName").Length / 1MB, 2)
$dbSize = [math]::Round((Get-Item "backups\$dbBackupName").Length / 1MB, 2)

# Создаем файл с информацией о резервной копии
$backupInfo = @"
# Backup created on $(Get-Date)

## Files:
- Project Archive: $archiveName
- Database: $dbBackupName

## Statistics:
- Created: $(Get-Date)
- Archive Size: $archiveSize MB
- Database Size: $dbSize MB

## Restoration:
1. Extract $archiveName
2. Install dependencies: npm install
3. Copy $dbBackupName to prisma\dev.db
4. Generate Prisma: npx prisma generate
5. Start: npm run dev

## Login Data:
- Admin: admin@marketplace.com / admin123
- Test: test@example.com / password123

## Useful Commands:
- View DB: npm run db:studio
- Create migration: npm run db:migrate
- Build: npm run build
"@

$backupInfo | Out-File -FilePath "backups\backup-$timestamp-info.md" -Encoding UTF8

Write-Host "Backup info created" -ForegroundColor Green

Write-Host "Backup created successfully!" -ForegroundColor Green
Write-Host "Files saved in: backups\" -ForegroundColor Cyan
Write-Host "Info file: backups\backup-$timestamp-info.md" -ForegroundColor Cyan