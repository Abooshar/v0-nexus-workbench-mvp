"use client"
import { LogOut, FileText, Upload } from "lucide-react"

interface NavigationProps {
  user: { id: string; email: string }
  onLogout: () => void
  onViewChange: (view: string) => void
}

export function Navigation({ user, onLogout, onViewChange }: NavigationProps) {
  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <span className="text-xs font-bold text-primary-foreground">NX</span>
          </div>
          <h1 className="text-xl font-bold">Nexus Workbench</h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onViewChange("upload")}
            className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-muted transition-colors"
          >
            <Upload className="w-4 h-4" />
            <span>Upload</span>
          </button>
          <button
            onClick={() => onViewChange("documents")}
            className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-muted transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span>Documents</span>
          </button>

          <div className="ml-4 pl-4 border-l border-border flex items-center gap-3">
            <div className="text-sm">
              <div className="font-medium text-foreground">{user.email}</div>
            </div>
            <button onClick={onLogout} className="p-2 hover:bg-muted rounded-lg transition-colors" title="Logout">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
