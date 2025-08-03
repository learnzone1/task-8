const users = [
    { firstName: 'Alice', lastName: 'Smith', age: 25 },
    { firstName: 'John', lastName: 'Doe', age: 17 },
    { firstName: 'Bob', lastName: 'Johnson', age: 30 },
    { firstName: 'Eve', lastName: 'Williams', age: 22 },
];

const processUsers = (users) => {
    const filtered = users.filter(user => user.age >= 18);

    const withFullName = filtered.map(user => ({
        ...user,
        fullName: `${user.firstName} ${user.lastName}`,
    }));

    const sorted = withFullName.sort((a, b) => b.age - a.age);

    const avgAge = sorted.length > 0
        ? sorted.reduce((sum, user) => sum + user.age, 0) / sorted.length
        : 0;

    const hasJohn = sorted.some(user => user.firstName === 'John');

    return {
        users: sorted,
        avgAge,
        hasJohn,
    };
};

console.log(processUsers(users));

module.exports = processUsers;