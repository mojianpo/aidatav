import Mock from 'mockjs'

Mock.setup({
  timeout: '350'
})

// Mock.mock(new RegExp('/sys/v1/page/create/'), (req, res) => {
//   debugger
//   alert(111)
//   return new Promise((resolve, reject) => {
//     resolve({ code: 200, body: { 'shareConfig': { 'coverImage': '', 'title': '这是#分享者#的大力推荐', 'description': '这是#分享者#大力推荐的H5' }, 'title': '未命名场景', 'coverImage': '', 'description': '我用夸克可视化编辑器做了一个超酷炫的H5，快来看看吧。', 'script': '', 'width': 375, 'height': 611, 'pageMode': 'h5', 'flipType': 0, 'slideNumber': false, 'status': 1, 'isPublish': false, 'isTemplate': false, 'members': [], 'version': 1, '_id': '6077e56847099f25d439acaa', 'pages': [{ 'uuid': 'bc51c982-8514-4e84-a5dd-c3c08686cd58', 'name': '', 'elements': [], 'commonStyle': { 'backgroundColor': '', 'backgroundImage': '', 'backgroundSize': 'cover' } }], 'author': '6075918f8645ac18a8cb5c77', 'created': '2021-04-15T07:04:08.393Z', 'updated': '2021-04-15T07:04:08.393Z', '__v': 0 } })
//   })
// })

export default Mock
