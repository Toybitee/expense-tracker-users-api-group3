// appController.js

let users = [];

// GET users
const getUsers = (req, res) => {
  res.json({ message: "Okay", users });
};

// POST create user
const createUser = (req, res) => {
  const { firstname, lastname } = req.body;
  if (!firstname || !lastname) {
    return res.status(400).json({ message: "firstname and lastname required" });
  }

  const newUser = { id: users.length + 1, firstname, lastname };
  users.push(newUser);
  res.json({ message: "User Created Successfully", user: newUser });
};

// PUT update user
const updateUser = (req, res) => {
  const { id } = req.params;
  const { firstname, lastname } = req.body;

  const user = users.find(u => u.id === parseInt(id));
  if (!user) return res.status(404).json({ message: "User not found" });

  if (firstname) user.firstname = firstname;
  if (lastname) user.lastname = lastname;

  res.json({ message: "User updated successfully", user });
};

// Export all handlers
module.exports = { getUsers, createUser, updateUser };
