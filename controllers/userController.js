const getAllUsers = (req, res) => {
    res.status(200).json(
        [
            { name: 'John Doe', age: 30 },
            { name: 'Jane Smith', age: 25 },
            { name: 'Emily Johnson', age: 22 }
        ]
    );
};

module.exports = {
    getAllUsers
};
