import React from "react";
import { User } from "@/types";
import { getInitials } from "@/lib/utils";

interface HeaderProps {
  user?: User;
  onMenuClick?: () => void;
}

export function Header({ user, onMenuClick }: HeaderProps) {
  const initials = getInitials(user?.firstName, user?.lastName);

  return (
    <header className="bg-linear-to-r from-blue-600 to-blue-700 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-full px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="text-2xl">🚀</div>
          <h1 className="text-xl font-bold">Trading Challenge</h1>
        </div>

        {user && (
          <button
            onClick={onMenuClick}
            className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 px-3 py-2 rounded-lg transition-colors"
          >
            {user.photoUrl ? (
              <img
                src={user.photoUrl}
                alt={user.firstName}
                className="w-8 h-8 rounded-full"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-blue-400 flex items-center justify-center text-sm">
                {initials}
              </div>
            )}
            <span className="text-sm font-medium">
              {user.firstName || "User"}
            </span>
          </button>
        )}
      </div>
    </header>
  );
}
