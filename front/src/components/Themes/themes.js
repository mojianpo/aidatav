import themewhite from '@/assets/images/dashboardLoading.gif'
import themeblue from '@/assets/images/dashboardLoadingBlue.gif'
import themeselected from '@/assets/images/themeselected.png'
import i18n from '@/lang'
export default {
  themeselected: themeselected,
  themes: [{ id: 'white', name: i18n.t('themes.white'), icon: themewhite }, { id: 'blue', name: i18n.t('themes.blue'), icon: themeblue }]
}
