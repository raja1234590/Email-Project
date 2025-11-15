# Installing Docker Desktop on Windows

## Step-by-Step Installation

### Step 1: Download Docker Desktop

1. Go to: **https://www.docker.com/products/docker-desktop/**
2. Click **"Download for Windows"**
3. The file will be named something like: `Docker Desktop Installer.exe`

### Step 2: Install Docker Desktop

1. **Run the installer** you just downloaded
2. **Check the boxes:**
   - ✅ "Use WSL 2 instead of Hyper-V" (recommended)
   - ✅ "Add shortcut to desktop"
3. Click **"Ok"** to start installation
4. Wait for installation to complete
5. **Restart your computer** when prompted (IMPORTANT!)

### Step 3: Start Docker Desktop

1. After restart, find **"Docker Desktop"** in Start menu
2. Launch Docker Desktop
3. **Wait 1-2 minutes** for Docker to fully start
4. You'll see a whale icon in your system tray when it's ready
5. Docker Desktop window should show "Docker Desktop is running"

### Step 4: Verify Installation

Open a **NEW** terminal (Git Bash or PowerShell) and run:

```bash
docker --version
```

You should see something like: `Docker version 24.0.0, build ...`

Then try:
```bash
docker compose version
```

### Step 5: Run the Project

Once Docker is running:

```bash
cd /d/ReachInbox
docker compose up -d
```

## Troubleshooting

### "WSL 2 installation is incomplete"

If you see this error:

1. **Install WSL 2:**
   ```powershell
   # Open PowerShell as Administrator and run:
   wsl --install
   ```

2. **Restart your computer**

3. **Try Docker Desktop again**

### "Virtualization is not enabled"

1. **Restart your computer**
2. **Enter BIOS/UEFI** (usually F2, F10, or Del during startup)
3. **Enable Virtualization** (VT-x or AMD-V)
4. **Save and exit BIOS**
5. **Start Windows and try Docker again**

### Docker Desktop Won't Start

1. **Check Windows Features:**
   - Open "Turn Windows features on or off"
   - Enable: "Virtual Machine Platform" and "Windows Subsystem for Linux"
   - Restart

2. **Update Windows** to the latest version

3. **Check system requirements:**
   - Windows 10 64-bit: Pro, Enterprise, or Education (Build 19041 or higher)
   - OR Windows 11 64-bit
   - WSL 2 feature enabled
   - Virtualization enabled in BIOS

## Alternative: Use Manual Setup

If Docker installation is problematic, see `MANUAL_SETUP.md` for setting up Elasticsearch and PostgreSQL manually.

## Need Help?

- Docker Desktop documentation: https://docs.docker.com/desktop/install/windows-install/
- Docker Desktop system requirements: https://docs.docker.com/desktop/install/windows-install/#system-requirements


