export default {
  CUR_PO: 'CUR_PO',
  ALERT_EDIT: true,
  CUR_TOKEN: 'CUR_TOKEN',
  LANGUAGE: 'LANGUAGE',
  SIZE: 'size',
  SIDEBARSTATUS: 'SIDEBARSTATUS',
  SPECSIDEBARSTATUS: 'SPECSIDEBARSTATUS',
  ORGCOLOR: 'ORGCOLOR',
  NOWCOLOR: 'NOWCOLOR',
  GFS: 'GFS',
  VGFS: 'VGFS',
  filtercc: 'FILTERCC',
  TMPVAR: 'TMPVAR',
  CLIENTID: 'DEF',
  MODE: 'mode', // edit manage
  TENANT_ID: 'TENANT_ID',
  // FIXTIME: 'FIXTIME',
  clear() {
    sessionStorage.removeItem(this.CUR_TOKEN)
    sessionStorage.removeItem(this.CUR_PO)
    sessionStorage.removeItem(this.GFS)
    sessionStorage.removeItem(this.VGFS)
  },
  setItem(key, obj) {
    if (
      typeof obj === 'string' ||
      typeof obj === 'number' ||
      typeof obj === 'boolean'
    ) {
      sessionStorage.setItem(key, obj)
    } else {
      sessionStorage.setItem(key, JSON.stringify(obj))
    }
  },
  getItem(key) {
    return sessionStorage.getItem(key)
  },
  removeItem(key) {
    sessionStorage.removeItem(key)
  },
  getItemObj(key) {
    let se = sessionStorage.getItem(key)
    if (se) {
      if (
        typeof obj === 'string' ||
        typeof obj === 'number' ||
        typeof obj === 'boolean'
      ) {
        return se
      } else {
        try {
          return JSON.parse(se)
        } catch (e) {
          return se
        }
      }
    } else {
      return null
    }
  },
}
