import i18n from '@/lang'

export default {
  type: 'ajax',
  title: i18n.t('charts.ajax.title'),
  desc: [i18n.t('charts.ajax.d'), i18n.t('charts.ajax.m')],
  icon: 'bes-ajax',
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: 'commonChart',
  colorFieldTypes: [],
  attrs: () => [
    {
      groupname: 'basic',
      items: [
        {
          label: 'url',
          key: 'url',
          valuetype: 'text',
          value: 'http://'
        },
        {
          label: 'method',
          key: 'method',
          valuetype: 'select',
          value: 'GET',
          options: [
            {
              label: 'GET',
              value: 'GET'
            },
            {
              label: 'POST',
              value: 'POST'
            }
          ]
        },
        {
          label: 'resEncoding',
          key: 'resEncoding',
          valuetype: 'select',
          value: 'UTF-8',
          options: [
            {
              label: 'UTF-8',
              value: 'UTF-8'
            },
            {
              label: 'GBK',
              value: 'GBK'
            }
          ]
        },
        {
          label: 'contentType',
          key: 'contentType',
          valuetype: 'select',
          value: '',
          options: [
            {
              label: 'none',
              value: ''
            },
            {
              label: 'application/json',
              value: 'application/json'
            },
            {
              label: 'application/x-www-form-urlencoded',
              value: 'application/x-www-form-urlencoded'
            },
            {
              label: 'multipart/form-data',
              value: 'multipart/form-data'
            },
            {
              label: 'application/xml',
              value: 'application/xml'
            },
            {
              label: 'text/xml',
              value: 'text/xml'
            },
            {
              label: 'text/html',
              value: 'text/html'
            }
          ]
        },

        {
          label: 'requestheader',
          key: 'requestheader',
          valuetype: 'textarea',
          value: '{}'
        },
        {
          label: 'requestbody',
          key: 'requestbody',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'renderType',
          key: 'renderType',
          valuetype: 'select',
          value: 'text',
          options: [
            {
              label: 'text',
              value: 'text'
            },
            {
              label: 'image',
              value: 'image'
            },
            {
              label: 'html',
              value: 'html'
            }
          ]
        }
      ]
    },
    {
      groupname: 'interaction',
      items: [
        {
          label: 'interactionClickJs',
          key: 'interactionClickJs',
          valuetype: 'textarea',
          value: ''
        }
      ]
    }
  ],
  scales: () => {
    let result = []

    return result
  },
  defaultConfig: () => {
    let result = { url: 'http://', method: 'GET', contentType: '', renderType: 'text', requestheader: '{}', requestbody: '', resEncoding: 'UTF-8' }

    return result
  }
}
