<template>
  <div class="login-container" :style="loginContainer">
    <div class="login-container-block">
      <div class="title-image">
        <img src="../../assets/images/bg.png" />
      </div>
      <el-form ref="loginForm" :model="loginForm" :rules="loginRules" class="login-form" auto-complete="off" label-position="left">
        <div class="title-container">
          <h3 class="title" :style="titleStyle">{{ title }}</h3>
        </div>

        <el-form-item prop="username">
          <el-input v-model="loginForm.username" :placeholder="$t('login.username')" name="username" type="text" maxlength="32" auto-complete="off">
            <span slot="prefix" class="svg-container">
              <svg-icon icon-class="bes-nav-user" />
            </span>
          </el-input>
        </el-form-item>

        <el-form-item prop="password">
          <el-input :type="passwordType" v-model="password" :placeholder="$t('login.password')" name="password" maxlength="128" auto-complete="off" @keyup.enter.native="handleLogin">
            <span slot="prefix" class="svg-container">
              <svg-icon icon-class="bes-password" />
            </span>
            <span slot="suffix" class="show-pwd" @click="showPwd">
              <svg-icon icon-class="bes-eye" />
            </span>
          </el-input>
        </el-form-item>
        <template v-if="captchaEnable">
          <el-col :span="16" :offset="1">
            <el-form-item prop="captcha">
              <el-input v-model="loginForm.captcha" style="margin-right: 5%;" :placeholder="$t('login.captcha')" name="j_captcha" maxlength="6" auto-complete="off" @keyup.enter.native="handleLogin">
                <span slot="prefix" class="svg-container iconcaptcha">
                  <svg-icon icon-class="bes-yanzhengma" />
                </span>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <img id="captchaimglog" :src="captcha" style="vertical-align: middle;height: 33px;width: 100%;margin-top:8px" @click="refreshlogImg" />
          </el-col>
        </template>
        <el-link type="primary" v-if="showhandleUMCLogin()" @click.native.prevent="handleUMCLogin">{{ $t("login.ssologin") }}</el-link>

        <el-button
          :loading="loading"
          type="primary"
          style="border-radius: 50px;display: block;margin: 0 auto;color: #fff;width:85%;margin-top:150px;margin-bottom:30px;background-image: linear-gradient(90deg, #00BFFF 0%, #0064FF 100%);line-height: 26px;font-size: 16px;"
          @click.native.prevent="handleLogin"
          >{{ $t("login.logIn") }}</el-button
        >
      </el-form>
    </div>
  </div>
</template>

<script>
import Storage from '@/utils/storage'
import { msgFormat } from '@/utils/validate'
import { getCaptcha } from '@/api/login'
import { _getToken, _getOauthConfig } from '@/api/config'
var CryptoJS = require('crypto-js')

export default {
  name: 'Login',
  components: {},
  data () {
    const validateUsername = msgFormat(this.$t('validator.required'), this.$t('login.username'))
    const checkpassword = (rule, value, callback) => {
      if (this.password === '' || this.password === undefined) {
        callback(new Error(this.$t('login.passwordRequired')))
      } else {
        callback()
      }
    }
    return {
      loginForm: {
        username: '',
        password: '',
        j_captcha: '',
        uuid: '-1'
      },
      loginRules: {
        username: [{ required: true, trigger: 'blur', message: validateUsername }],
        password: [{ validator: checkpassword, trigger: 'blur' }]
      },
      sso: 0,
      authUrl: '',
      enable: false,
      autoLoginEnabled: false,
      captcha: '',
      password: '',
      passwordType: 'password',
      loading: false,
      redirect: undefined,
      title: ''
    }
  },
  computed: {
    loginContainer () {
      let style = {}
      let bg2 = window.g.vue_app_media_api + '/global/img/bg2.png'

      style['background-image'] = `url(${bg2})`
      style['background-size'] = '100% 100%'
      style['background-repeat'] = 'no-repeat'
      return style
    },
    captchaEnable () {
      return window.g.captchaEnable
    },
    titleStyle () {
      let style = {}
      style['font-size'] = 480 / this.title.length + 'px'
      return style
    }
  },
  watch: {},
  created () {
    this.title = window.g.vue_app_title || ''
    if (Storage.getItem(Storage.CUR_TOKEN) && Storage.getItemObj(Storage.CUR_PO) !== null) {
      this.$route.replace('/')
      return
    }
    if (this.$route.query) {
      let redirect = this.$route.query.redirect || '/'
      for (let key in this.$route.query) {
        if (key === 'redirect') {
          continue
        }
        if (key === 'sso') {
          this.sso = this.$route.query[key]
        }
        if (redirect.indexOf('?') > 0) {
          redirect = redirect + '&' + key + '=' + this.$route.query[key]
        } else {
          redirect = redirect + '?' + key + '=' + this.$route.query[key]
        }
      }
      this.redirect = redirect
    }
    _getOauthConfig().then((response) => {
      let item = response.data.item
      this.authUrl = item.url
      this.enable = item.enabled
      this.autoLoginEnabled = item.autoLoginEnabled
    })
    this.refreshlogImg()
  },
  mounted () {},
  destroyed () {
    // window.removeEventListener('hashchange', this.afterQRScan)
  },
  methods: {
    showhandleUMCLogin () {
      if (this.enable && !this.autoLoginEnabled) {
        return true
      } else {
        return false
      }
    },
    handleUMCLogin () {
      _getToken().then(
        (res) => {
          if (res.data && res.data.user) {
            this.$store.dispatch('updatePo', res.data.user)
            this.$store.dispatch('updateToken', res.data.token)
            this.$router.push({ path: this.redirect || '/' })
          } else {
            let url = window.g.vue_app_url + '/'
            if (res.response && res.response.data && res.response.data.msg) {
              url = res.response.data.msg
            }
            location.href = url
          }
        },
        (err) => {
          if (err.response.data.code === 302) {
            location.href = err.response.data.msg
          } else if (err.response.data.code === 888) {
          } else {
            location.href = window.g.vue_app_url + '/'
          }
        }
      )
    },
    showPwd () {
      if (this.passwordType === 'password') {
        this.passwordType = ''
      } else {
        this.passwordType = 'password'
      }
    },
    getUUID () {
      var originStr = 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'
      var originChar = '0123456789abcdef'
      var len = originChar.length
      return originStr.replace(/x/g, function (match) {
        return originChar.charAt(Math.floor(Math.random() * len))
      })
    },
    refreshlogImg () {
      var uuid = this.getUUID()
      this.loginForm.uuid = uuid
      let param = { uuid: uuid }
      getCaptcha(param).then((response) => {
        this.captcha = response.data.item
      })
    },
    encrypt (password) {
      var keystr = 'BESConsole-Login'
      var key = CryptoJS.enc.Utf8.parse(keystr)
      return CryptoJS.AES.encrypt(password, key, {
        iv: key,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7
      }).toString()
    },
    handleLogin () {
      this.$refs.loginForm.validate((valid) => {
        if (valid) {
          this.loading = true
          this.loginForm.password = this.encrypt(this.password)
          this.$store
            .dispatch('login', this.loginForm)
            .then(() => {
              this.loading = false
              this.$router.push({ path: this.redirect || '/' }).catch((failture) => {})
            })
            .catch((e) => {
              this.loading = false
              this.refreshlogImg()
            })
        } else {
          return false
        }
      })
    },
    afterQRScan () {}
  }
}
</script>

<style rel="stylesheet/scss" lang="scss">
/* reset element-ui css */
.login-container {
  .el-input {
    display: inline-block;
    height: 42px;
    width: 85%;
    input {
      background: transparent;
      background-color: none !important;
      -webkit-appearance: none;
      border-radius: 0px;
      padding: 12px 5px 12px 15px;
      height: 42px;
    }
  }
  .el-form-item {
    // border: 1px solid rgba(0, 0, 0, 0.1);
    // border-radius: 5px;
    // color: #454545;
  }
}
</style>

<style rel="stylesheet/scss" lang="scss" scoped>
$bg: #2d3a4b;
$dark_gray: #889aa4;
$light_gray: #eee;
.login-form {
  background-color: white;
  width: 40%;
  padding: 6% 25px 10% 25px;
  border-radius: 0 8px 8px 0;
  box-shadow: -5px 0 8px 0 rgba(0, 0, 0, 0.1);
  min-width: 500px;
}

.login-container {
  position: fixed;
  height: 100%;
  width: 100%;
  background-color: #eee;
  display: flex;
  align-items: center;
  justify-content: center;
  .login-container-block {
    width: 82%;
    height: 82%;
    background: #fff;
    border-radius: 8px;
    display: flex;
  }
  .svg-container {
    padding-left: 15px;
    color: $dark_gray;
    vertical-align: middle;
    width: 30px;
    height: 39px;
    display: inline-block;
  }
  .title-container {
    position: relative;

    .title {
      text-align: center;
      line-height: 0px;
      letter-spacing: 4px;
      font-weight: 900;
      color: #0d53c2;
      display: block;
      min-width: 450px;
      margin: 60px;
    }
    .set-language {
      color: #fff;
      position: absolute;
      top: 5px;
      right: 0px;
    }
  }
  .show-pwd {
    position: absolute;
    right: 10px;
    font-size: 16px;
    color: $dark_gray;
    cursor: pointer;
    user-select: none;
  }
  .title-image {
    display: flex;
    align-items: center;
    width: 60%;
    img {
      width: 100%;
      height: 100%;
      vertical-align: middle;
    }
  }
  .iconcaptcha {
    padding-left: 11.5px;
    i {
      font-size: 22px;
    }
  }
}
::v-deep .el-form-item {
  text-align: center;
}
::v-deep .el-input__inner {
  width: 100%;
  border-top-width: 0px;
  border-left-width: 0px;
  border-right-width: 0px;
  border-bottom-width: 1px;
  padding: 14px 5px 12px 43px !important;
  /*outline: medium;*/
}
::v-deep .el-form-item__error {
  left: 10%;
}
::v-deep .el-link.el-link--primary {
  color: #0071af;
  margin-left: 21%;
  margin-top: 5%;
}
</style>
