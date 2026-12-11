import i18n from '@/lang'

export default {
  type: 'weather',
  title: i18n.t('charts.weather.title'),
  desc: [i18n.t('charts.weather.d'), i18n.t('charts.ajax.m')],
  icon: 'bes-tianqi',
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
          label: 'imgprefix',
          key: 'imgprefix',
          valuetype: 'text',
          value: ''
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
          label: 'labelfontSize',
          key: 'labelfontSize',
          valuetype: 'number',
          value: 12,
          step: 1,
          min: 1,
          max: 100
        },
        {
          label: 'labelcolor',
          key: 'labelcolor',
          valuetype: 'color',
          value: '#666'
        },
        {
          label: 'opentext',
          key: 'opentext',
          valuetype: 'boolean',
          value: false
        },
        {
          label: 'opencity',
          key: 'opencity',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'openimg',
          key: 'openimg',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'opendu',
          key: 'opendu',
          valuetype: 'boolean',
          value: true
        },
        {
          label: 'selfstyle',
          key: 'selfstyle',
          valuetype: 'textarea',
          value: ''
        },
        {
          label: 'customJs',
          key: 'customJs',
          valuetype: 'textarea',
          value: ''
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
    let result = {
      url: 'http://',
      method: 'GET',
      contentType: '',
      customJs: '',
      requestheader: '{}',
      requestbody: '',
      resEncoding: 'UTF-8',
      opentext: false,
      opencity: true,
      openimg: true,
      opendu: true,
      imgprefix: '',
      labelfontSize: 12,
      labelcolor: '#666',
      selfstyle: ''
    }

    return result
  }
}
