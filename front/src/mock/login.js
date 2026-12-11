const userMap = {
  admin: {
    permissions: ['admin'],
    po: { username: 'admin', displayname: '管理员' },
    token: 'admin'
  }
}

export default {
  login: config => {
    const { username } = JSON.parse(config.body)
    return userMap[username]
  },
  logout: () => 'success'
}
