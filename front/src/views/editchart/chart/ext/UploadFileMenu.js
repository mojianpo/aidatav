
class UploadFileMenu {
    constructor(instance) {
        this.title = '上传文件'
        this.tag = 'button'
        this.instance = instance
    }

    getValue(editor) {
        return false
    }

    isActive(editor) {
        return true
    }

    isDisabled(editor) {
        return false
    }

    exec(editor, value) {
        if (this.isDisabled(editor)) return
        if (this.instance && this.instance.uploadfileClick) {
            this.instance.uploadfileClick()
        }
    }
}
export { UploadFileMenu }
