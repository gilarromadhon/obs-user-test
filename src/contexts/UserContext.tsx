import { useState } from 'react'
import type { ReactNode } from 'react'
import { UserContext } from './useUserContext'

export interface User {
  id: number
  name: string
  username: string
  email: string
  phone: string
  address: string
  company: string
}

export interface UserContextType {
  selectedUser: User | null
  isModalOpen: boolean
  isAddModalOpen: boolean
  isEditModalOpen: boolean
  isDeleteDialogOpen: boolean
  userToDelete: User | null
  users: User[]
  openUserDetail: (user: User) => void
  closeUserDetail: () => void
  openAddUser: () => void
  closeAddUser: () => void
  openEditUser: (user: User) => void
  closeEditUser: () => void
  openDeleteDialog: (user: User) => void
  closeDeleteDialog: () => void
  addUser: (user: Omit<User, 'id'>) => void
  updateUser: (id: number, user: Omit<User, 'id'>) => void
  deleteUser: (id: number) => void
  setUsers: (users: User[]) => void
}

interface UserProviderProps {
  children: ReactNode
}

export const UserProvider = ({ children }: UserProviderProps) => {
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [userToDelete, setUserToDelete] = useState<User | null>(null)
  const [users, setUsers] = useState<User[]>([])

  const openUserDetail = (user: User) => {
    setSelectedUser(user)
    setIsModalOpen(true)
  }

  const closeUserDetail = () => {
    setIsModalOpen(false)
    setSelectedUser(null)
  }

  const openAddUser = () => {
    setIsAddModalOpen(true)
  }

  const closeAddUser = () => {
    setIsAddModalOpen(false)
  }

  const openEditUser = (user: User) => {
    setSelectedUser(user)
    setIsEditModalOpen(true)
  }

  const closeEditUser = () => {
    setIsEditModalOpen(false)
    setSelectedUser(null)
  }

  const openDeleteDialog = (user: User) => {
    setUserToDelete(user)
    setIsDeleteDialogOpen(true)
  }

  const closeDeleteDialog = () => {
    setIsDeleteDialogOpen(false)
    setUserToDelete(null)
  }

  const addUser = (userData: Omit<User, 'id'>) => {
    const newUser: User = {
      ...userData,
      id: Math.max(...users.map(u => u.id), 0) + 1,
    }
    setUsers([...users, newUser])
    closeAddUser()
  }

  const updateUser = (id: number, userData: Omit<User, 'id'>) => {
    setUsers(users.map(user => user.id === id ? { ...userData, id } : user))
    closeEditUser()
  }

  const deleteUser = (id: number) => {
    setUsers(users.filter(user => user.id !== id))
    closeDeleteDialog()
  }

  return (
    <UserContext.Provider
      value={{
        selectedUser,
        isModalOpen,
        isAddModalOpen,
        isEditModalOpen,
        isDeleteDialogOpen,
        userToDelete,
        users,
        openUserDetail,
        closeUserDetail,
        openAddUser,
        closeAddUser,
        openEditUser,
        closeEditUser,
        openDeleteDialog,
        closeDeleteDialog,
        addUser,
        updateUser,
        deleteUser,
        setUsers,
      }}
    >
      {children}
    </UserContext.Provider>
  )
}

