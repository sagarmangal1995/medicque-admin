import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Avatar,
  Typography,
  Grid,
  Divider,
  TextField,
  Button,
  useTheme,
} from "@mui/material";
import { useProfileContext } from "../context/ProfileContext";
import { getProfile } from "../api/services";

const ProfilePage = () => {
  const { profile, updateProfile } = useProfileContext(); // assume updateProfile exists
  const theme = useTheme();
  const [formData, setFormData] = useState(profile || {});
  const [isEditing, setIsEditing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!profile) {
    return (
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        height="60vh"
        flexDirection="column"
      >
        <Typography variant="h6" color="text.secondary">
          No profile data found.
        </Typography>
      </Box>
    );
  }

  const handleChange = (field) => (event) => {
    setFormData({ ...formData, [field]: event.target.value });
  };

  const handleSave = async () => {
  setIsSubmitting(true);
  try {
    // Call your API to update the profile
    const response = await getProfile.submitProfileChanges(formData);
    console.log(response.data,"dfhj")
    // If API returns updated data, use that to refresh context
    if (response && response.data) {
      updateProfile(response.data.data.success);
    } else {
      updateProfile(formData);
    }

    // Exit edit mode once successful
    setIsEditing(false);
  } catch (error) {
    console.error("Error updating profile:", error);
    // You can optionally show an alert or set error state here
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        background: `linear-gradient(135deg, ${theme.palette.background.default}, ${theme.palette.action.hover})`,
        px: 0,
        py: 4,
      }}
    >
      <Card
        sx={{
          width: "100%",
          maxWidth: 700,
          borderRadius: 4,
          boxShadow: "0 8px 22px rgba(0,0,0,0.1)",
          backdropFilter: "blur(8px)",
          background:
            theme.palette.mode === "light"
              ? "rgba(255, 255, 255, 0.85)"
              : "rgba(30, 30, 30, 0.75)",
        }}
      >
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          {/* Header */}
          <Box textAlign="center" mb={3}>
            <Avatar
              src={formData.imagePath || ""}
              sx={{
                width: 90,
                height: 90,
                mx: "auto",
                bgcolor: theme.palette.primary.main,
                fontSize: 36,
                mb: 1,
              }}
            >
              {formData.fullName?.charAt(0) || "A"}
            </Avatar>

            <Typography variant="h5" fontWeight={600}>
              {formData.fullName || "User Profile"}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Role: {formData.role || "N/A"}
            </Typography>
          </Box>

          <Divider sx={{ mb: 3 }} />

          {/* Info / Editable Fields */}
          <Grid container spacing={2}>
            {[
              { label: "Full Name", field: "fullName" },
              { label: "Email ID", field: "emailId" },
              { label: "Mobile Number", field: "mobileNumber" },
              { label: "Gender", field: "gender" },
              { label: "Pincode", field: "pincode" },
              { label: "Age", field: "age" },
            ].map(({ label, field }) => (
              <Grid item xs={12} sm={6} key={field}>
                {isEditing ? (
                  <TextField
                    fullWidth
                    label={label}
                    value={formData[field] || ""}
                    onChange={handleChange(field)}
                  />
                ) : (
                  <Box>
                    <Typography variant="subtitle2" color="text.secondary">
                      {label}
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                      {formData[field] || "-"}
                    </Typography>
                  </Box>
                )}
              </Grid>
            ))}
          </Grid>

          {/* Action Buttons */}
          <Box textAlign="center" mt={4}>
            {!isEditing ? (
              <Button
                variant="contained"
                color="primary"
                onClick={() => setIsEditing(true)}
                sx={{
                  textTransform: "none",
                  px: 5,
                  py: 1.2,
                  borderRadius: 2,
                  fontWeight: 600,
                }}
              >
                Edit Profile
              </Button>
            ) : (
              <>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleSave}
                  disabled={isSubmitting}
                  sx={{
                    textTransform: "none",
                    px: 4,
                    py: 1.2,
                    borderRadius: 2,
                    fontWeight: 600,
                    mr: 2,
                  }}
                >
                  {isSubmitting ? "Saving..." : "Save Changes"}
                </Button>
                <Button
                  variant="outlined"
                  color="secondary"
                  onClick={() => {
                    setFormData(profile);
                    setIsEditing(false);
                  }}
                  sx={{
                    textTransform: "none",
                    px: 4,
                    py: 1.2,
                    borderRadius: 2,
                    fontWeight: 600,
                  }}
                >
                  Cancel
                </Button>
              </>
            )}
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ProfilePage;
