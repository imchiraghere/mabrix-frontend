import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import {
  INITIAL_TEAM_MEMBERS,
  hasEditAccess,
  hasViewAccess,
  canEditSeo as checkCanEditSeo,
  canManageTeam as checkCanManageTeam,
  ROLE_PRESETS,
} from "./permissions";
import { showToast } from "./toast";
import { STORAGE_KEYS } from "./constant";

const StoreContext = createContext(null);

export const ContextProvider = ({ children }) => {
  const [teamMembers, setTeamMembers] = useState(() => {
    if (typeof window === "undefined") return INITIAL_TEAM_MEMBERS;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TEAM_MEMBERS);
      return saved ? JSON.parse(saved) : INITIAL_TEAM_MEMBERS;
    } catch {
      return INITIAL_TEAM_MEMBERS;
    }
  });

  const [currentUser, setCurrentUser] = useState(() => {
    if (typeof window === "undefined") return INITIAL_TEAM_MEMBERS[0];
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USER);
      if (saved) return JSON.parse(saved);
      return INITIAL_TEAM_MEMBERS[0];
    } catch {
      return INITIAL_TEAM_MEMBERS[0];
    }
  });

  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return localStorage.getItem(STORAGE_KEYS.THEME) === "dark";
    } catch {
      return false;
    }
  });

  // Keep localStorage updated
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.TEAM_MEMBERS, JSON.stringify(teamMembers));
    } catch {
      // ignore
    }
  }, [teamMembers]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(currentUser));
    } catch {
      // ignore
    }
  }, [currentUser]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem(STORAGE_KEYS.THEME, "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem(STORAGE_KEYS.THEME, "light");
    }
    return () => {
      document.documentElement.classList.remove("dark");
    };
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  const handleLogout = () => {
    try {
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
    } catch {
      // ignore
    }
    window.location.href = "/admin/login";
  };

  const switchActiveUser = useCallback((userId) => {
    const found = teamMembers.find((m) => m.id === userId);
    if (found) {
      setCurrentUser(found);
      showToast({
        title: "Active User Switched",
        message: `Now operating as ${found.name} (${ROLE_PRESETS[found.role]?.label || found.role}).`,
        type: "info",
      });
    }
  }, [teamMembers]);

  const updateTeamMember = useCallback((userId, updatedData) => {
    setTeamMembers((prev) =>
      prev.map((m) => {
        if (m.id === userId) {
          const updated = { ...m, ...updatedData };
          if (currentUser?.id === userId) {
            setCurrentUser(updated);
          }
          return updated;
        }
        return m;
      })
    );
    showToast({
      title: "Team Member Updated",
      message: `Permissions updated successfully.`,
      type: "success",
    });
  }, [currentUser]);

  const addTeamMember = useCallback((newMemberData) => {
    const roleConfig = ROLE_PRESETS[newMemberData.role] || ROLE_PRESETS.VIEWER;
    const newMember = {
      id: `user-${Date.now()}`,
      status: "active",
      lastLogin: "Never",
      avatar: newMemberData.avatar || "",
      permissions: newMemberData.permissions || { ...roleConfig.permissions },
      ...newMemberData,
    };

    setTeamMembers((prev) => [newMember, ...prev]);
    showToast({
      title: "Member Invited",
      message: `${newMember.name} added to admin team.`,
      type: "success",
    });
    return newMember;
  }, []);

  const deleteTeamMember = useCallback((userId) => {
    if (currentUser?.id === userId) {
      showToast({
        title: "Action Denied",
        message: "You cannot delete your own active administrator account.",
        type: "error",
      });
      return;
    }
    setTeamMembers((prev) => prev.filter((m) => m.id !== userId));
    showToast({
      title: "Member Removed",
      message: "The user has been removed from admin team.",
      type: "info",
    });
  }, [currentUser]);

  // Permission check helpers
  const hasEdit = useCallback(
    (moduleKey) => hasEditAccess(currentUser, moduleKey),
    [currentUser]
  );

  const hasView = useCallback(
    (moduleKey) => hasViewAccess(currentUser, moduleKey),
    [currentUser]
  );

  const canEditSeo = useCallback(
    () => checkCanEditSeo(currentUser),
    [currentUser]
  );

  const canManageTeam = useCallback(
    () => checkCanManageTeam(currentUser),
    [currentUser]
  );

  return (
    <StoreContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        userInfo: currentUser,
        setUserInfo: setCurrentUser,
        teamMembers,
        setTeamMembers,
        switchActiveUser,
        updateTeamMember,
        addTeamMember,
        deleteTeamMember,
        hasEdit,
        hasView,
        canEditSeo,
        canManageTeam,
        darkMode,
        toggleDarkMode,
        handleLogout,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within ContextProvider");
  }
  return context;
};
