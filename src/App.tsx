import { useEffect, useState } from 'react'
import './App.css'
import {
  Box,
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Modal,
  Card,
  CardContent,
  Avatar,
  Divider,
  Button,
  TextField,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material'
import VisibilityIcon from "@mui/icons-material/Visibility";
import CloseIcon from "@mui/icons-material/Close";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import BusinessIcon from "@mui/icons-material/Business";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { CssBaseline } from '@mui/material'
import { useUserContext } from './contexts/useUserContext'
import type { User } from './contexts/UserContext'

interface ApiUser {
  id: number
  name: string
  username: string
  email: string
  phone: string
  website: string
  address: {
    street: string
    suite: string
    city: string
    zipcode: string
  }
  company: {
    name: string
  }
}


function App() {
  const {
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
  } = useUserContext()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
    address: '',
    company: '',
  })

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users')
        if (!res.ok) {
          throw new Error('Failed to fetch users')
        }
        const data: ApiUser[] = await res.json()

        const mapped: User[] = data.map((user) => ({
          id: user.id,
          name: user.name,
          username: user.username,
          email: user.email,
          phone: user.phone,
          address: `${user.address.street}, ${user.address.suite}, ${user.address.city}, ${user.address.zipcode}`,
          company: user.company.name,
        }));

        setUsers(mapped)
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [setUsers])

  const handleInputChange = (field: string) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({ ...formData, [field]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (
      formData.name &&
      formData.username &&
      formData.email &&
      formData.phone &&
      formData.address &&
      formData.company
    ) {
      addUser(formData)
      setFormData({
        name: '',
        username: '',
        email: '',
        phone: '',
        address: '',
        company: '',
      })
    }
  }

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (
      selectedUser &&
      formData.name &&
      formData.username &&
      formData.email &&
      formData.phone &&
      formData.address &&
      formData.company
    ) {
      updateUser(selectedUser.id, formData)
      setFormData({
        name: '',
        username: '',
        email: '',
        phone: '',
        address: '',
        company: '',
      })
      closeEditUser()
    }
  }

  const handleDeleteConfirm = () => {
    if (userToDelete) {
      deleteUser(userToDelete.id)
    }
  }

  const handleEditClick = (user: User) => {
    setFormData({
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone,
      address: user.address,
      company: user.company,
    })
    openEditUser(user)
  }

  const handleCloseEdit = () => {
    closeEditUser()
    setFormData({
      name: '',
      username: '',
      email: '',
      phone: '',
      address: '',
      company: '',
    })
  }

  return (
    <>
      <CssBaseline />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 3,
          }}
        >
          <Box>
            <Typography variant="h4" component="h1" gutterBottom>
              List User
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={openAddUser}
            sx={{ height: 'fit-content' }}
          >
            Add User
          </Button>
        </Box>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell></TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Username</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading && (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    Loading users...
                  </TableCell>
                </TableRow>
              )}
              {error && !loading && (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ color: "error.main" }}>
                    {error}
                  </TableCell>
                </TableRow>
              )}
              {!loading &&
                !error &&
                users.map((user) => (
                  <TableRow key={user.id} hover>
                    <TableCell>
                      <Avatar 
                        alt={user.name} 
                        src={`https://picsum.photos/seed/${user.id}/40/40`}
                        sx={{ width: 40, height: 40 }}
                      />
                    </TableCell>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.username}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.phone}</TableCell>
                    <TableCell align="center">
                      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                        <IconButton color="primary" onClick={() => openUserDetail(user)} aria-label="view details">
                          <VisibilityIcon />
                        </IconButton>
                        <IconButton color="success" onClick={() => handleEditClick(user)} aria-label="edit user">
                          <EditIcon />
                        </IconButton>
                        <IconButton color="error" onClick={() => openDeleteDialog(user)} aria-label="delete user">
                          <DeleteIcon />
                        </IconButton>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Modal open={isModalOpen} onClose={closeUserDetail} aria-labelledby="user-detail-modal" aria-describedby="user-detail-description">
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: { xs: "90%", sm: 500 },
              bgcolor: "background.paper",
              borderRadius: 2,
              boxShadow: 24,
              p: 0,
              maxHeight: "90vh",
              overflow: "auto",
            }}
          >
            {selectedUser && (
              <Card>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    p: 2,
                    pb: 1,
                  }}
                >
                  <Typography variant="h5" component="h2">
                    User Details
                  </Typography>
                  <IconButton onClick={closeUserDetail} aria-label="close">
                    <CloseIcon />
                  </IconButton>
                </Box>
                <Divider />
                <CardContent sx={{ p: 3 }}>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      mb: 3,
                    }}
                  >
                    <Avatar
                      sx={{
                        width: 100,
                        height: 100,
                        mb: 2,
                      }}
                      alt={selectedUser.name}
                      src={`https://picsum.photos/seed/${selectedUser.id}/200/200`}
                    />

                    <Typography variant="h5" gutterBottom>
                      {selectedUser.name}
                    </Typography>
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <EmailIcon color="action" />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          Email
                        </Typography>
                        <Typography variant="body1">{selectedUser.email}</Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <PhoneIcon color="action" />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          Phone
                        </Typography>
                        <Typography variant="body1">{selectedUser.phone}</Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <LocationOnIcon color="action" />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          Address
                        </Typography>
                        <Typography variant="body1">{selectedUser.address}</Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <BusinessIcon color="action" />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          Company
                        </Typography>
                        <Typography variant="body1">{selectedUser.company}</Typography>
                      </Box>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            )}
          </Box>
        </Modal>

        {/* Add User Modal */}
        <Modal
          open={isAddModalOpen}
          onClose={closeAddUser}
          aria-labelledby="add-user-modal"
          aria-describedby="add-user-description"
        >
          <Box
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: { xs: '90%', sm: 500 },
              bgcolor: 'background.paper',
              borderRadius: 2,
              boxShadow: 24,
              p: 0,
              maxHeight: '90vh',
              overflow: 'auto',
            }}
          >
            <Card>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  p: 2,
                  pb: 1,
                }}
              >
                <Typography variant="h5" component="h2">
                  Add New User
                </Typography>
                <IconButton onClick={closeAddUser} aria-label="close">
                  <CloseIcon />
                </IconButton>
              </Box>
              <Divider />
              <CardContent sx={{ p: 3 }}>
                <form onSubmit={handleSubmit}>
                  <Stack spacing={3}>
                    <TextField
                      label="Name"
                      required
                      fullWidth
                      value={formData.name}
                      onChange={handleInputChange('name')}
                    />
                    <TextField
                      label="Username"
                      required
                      fullWidth
                      value={formData.username}
                      onChange={handleInputChange('username')}
                    />
                    <TextField
                      label="Email"
                      type="email"
                      required
                      fullWidth
                      value={formData.email}
                      onChange={handleInputChange('email')}
                    />
                    <TextField
                      label="Phone"
                      required
                      fullWidth
                      value={formData.phone}
                      onChange={handleInputChange('phone')}
                    />
                    <TextField
                      label="Address"
                      required
                      fullWidth
                      multiline
                      rows={2}
                      value={formData.address}
                      onChange={handleInputChange('address')}
                    />
                    <TextField
                      label="Company"
                      required
                      fullWidth
                      value={formData.company}
                      onChange={handleInputChange('company')}
                    />
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                      <Button variant="outlined" onClick={closeAddUser}>
                        Cancel
                      </Button>
                      <Button type="submit" variant="contained">
                        Add User
                      </Button>
                    </Box>
                  </Stack>
                </form>
              </CardContent>
            </Card>
          </Box>
        </Modal>

        {/* Edit User Modal */}
        <Modal
          open={isEditModalOpen}
          onClose={handleCloseEdit}
          aria-labelledby="edit-user-modal"
          aria-describedby="edit-user-description"
        >
          <Box
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: { xs: '90%', sm: 500 },
              bgcolor: 'background.paper',
              borderRadius: 2,
              boxShadow: 24,
              p: 0,
              maxHeight: '90vh',
              overflow: 'auto',
            }}
          >
            <Card>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  p: 2,
                  pb: 1,
                }}
              >
                <Typography variant="h5" component="h2">
                  Edit User
                </Typography>
                <IconButton onClick={handleCloseEdit} aria-label="close">
                  <CloseIcon />
                </IconButton>
              </Box>
              <Divider />
              <CardContent sx={{ p: 3 }}>
                <form onSubmit={handleEditSubmit}>
                  <Stack spacing={3}>
                    <TextField
                      label="Name"
                      required
                      fullWidth
                      value={formData.name}
                      onChange={handleInputChange('name')}
                    />
                    <TextField
                      label="Username"
                      required
                      fullWidth
                      value={formData.username}
                      onChange={handleInputChange('username')}
                    />
                    <TextField
                      label="Email"
                      type="email"
                      required
                      fullWidth
                      value={formData.email}
                      onChange={handleInputChange('email')}
                    />
                    <TextField
                      label="Phone"
                      required
                      fullWidth
                      value={formData.phone}
                      onChange={handleInputChange('phone')}
                    />
                    <TextField
                      label="Address"
                      required
                      fullWidth
                      multiline
                      rows={2}
                      value={formData.address}
                      onChange={handleInputChange('address')}
                    />
                    <TextField
                      label="Company"
                      required
                      fullWidth
                      value={formData.company}
                      onChange={handleInputChange('company')}
                    />
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                      <Button variant="outlined" onClick={handleCloseEdit}>
                        Cancel
                      </Button>
                      <Button type="submit" variant="contained">
                        Update User
                      </Button>
                    </Box>
                  </Stack>
                </form>
              </CardContent>
            </Card>
          </Box>
        </Modal>

        {/* Delete Confirmation Dialog */}
        <Dialog
          open={isDeleteDialogOpen}
          onClose={closeDeleteDialog}
          aria-labelledby="delete-dialog-title"
          aria-describedby="delete-dialog-description"
        >
          <DialogTitle id="delete-dialog-title">
            Delete User
          </DialogTitle>
          <DialogContent>
            <DialogContentText id="delete-dialog-description">
              Are you sure you want to delete <strong>{userToDelete?.name}</strong>? This action cannot be undone.
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={closeDeleteDialog} color="primary">
              Cancel
            </Button>
            <Button onClick={handleDeleteConfirm} color="error" variant="contained">
              Delete
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </>
  );
}

export default App
