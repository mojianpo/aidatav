/*eslint-disable */
import i18n from "@/lang"

/*eslint-disable */
export default {
  type: "bubbleArray",
  title: i18n.t("charts.bubbleArray.title"),
  desc: [i18n.t("charts.bubbleArray.d"), i18n.t("charts.bubbleArray.m")],
  icon: "bes-qipaogaojing",
  dMin: 0,
  dMax: 0,
  mMin: 0,
  mMax: 0,
  cMin: 0,
  cMax: 0,
  colorMin: 0,
  colorMax: 0,
  componentType: "bubbleArrayChart",
  colorFieldTypes: [],
  needdata: true,
  attrs: () => [
    {
      groupname: "field",
      items: [
        {
          label: "nameField",
          key: "nameField",
          valuetype: "text",
          value: "",
        },
        {
          label: "statusField",
          key: "statusField",
          valuetype: "text",
          value: "",
        },
        {
          label: "gaojingField1",
          key: "gaojingField1",
          valuetype: "text",
          value: "",
        },
        {
          label: "gaojingField2",
          key: "gaojingField2",
          valuetype: "text",
          value: "",
        },
        {
          label: "gaojingField3",
          key: "gaojingField3",
          valuetype: "text",
          value: "",
        },
      ],
    },
    {
      groupname: "basic",
      items: [
        {
          label: "fontSize",
          key: "fontSize",
          valuetype: "number",
          value: 12,
          step: 1,
          min: 12,
          max: 100,
        },
        {
          label: "startNumber",
          key: "startNumber",
          valuetype: "number",
          value: 4,
          step: 1,
          min: 1,
          max: 10,
        },
        {
          label: "maxNumber",
          key: "maxNumber",
          valuetype: "number",
          value: 6,
          step: 1,
          min: 2,
          max: 10,
        },
        {
          label: "bubbleSize",
          key: "bubbleSize",
          valuetype: "number",
          value: 60,
          step: 1,
          min: 40,
          max: 100,
        },
        {
          label: "rowHeight",
          key: "rowHeight",
          valuetype: "number",
          value: 100,
          step: 1,
          min: 1,
          max: 300,
        },
        {
          label: "textHeight",
          key: "textHeight",
          valuetype: "number",
          value: 14,
          step: 1,
          min: 1,
          max: 300,
        },
        {
          label: "columnWidth",
          key: "columnWidth",
          valuetype: "number",
          value: 120,
          step: 1,
          min: 1,
          max: 300,
        },
        {
          label: "bubbleColor",
          key: "bubbleColor",
          valuetype: "color",
          value: "#0896ba",
        },
        {
          label: "bubbleFontColor",
          key: "bubbleFontColor",
          valuetype: "color",
          value: "#fff",
        },
        {
          label: "nameFontSize",
          key: "nameFontSize",
          valuetype: "number",
          value: 12,
          step: 1,
          min: 12,
          max: 100,
        },
        {
          label: "nameColor",
          key: "nameColor",
          valuetype: "color",
          value: "#333",
        },
        {
          label: "namePosX",
          key: "namePosX",
          valuetype: "number",
          value: 0,
          step: 1,
          min: -40,
          max: 100,
        },
        {
          label: "namePosY",
          key: "namePosY",
          valuetype: "number",
          value: 0,
          step: 1,
          min: -40,
          max: 100,
        },
        {
          label: "waringPosX",
          key: "waringPosX",
          valuetype: "number",
          value: 0,
          step: 1,
          min: -40,
          max: 100,
        },
        {
          label: "waringPosY",
          key: "waringPosY",
          valuetype: "number",
          value: 0,
          step: 1,
          min: -40,
          max: 100,
        },
        {
          label: "clickEffect",
          key: "clickEffect",
          valuetype: "boolean",
          value: false,
        },
        {
          label: "autoClickLoop",
          key: "autoClickLoop",
          valuetype: "boolean",
          value: false,
        },
        {
          label: "LoopTimeOut",
          key: "LoopTimeOut",
          valuetype: "number",
          value: 2000,
          step: 1000,
          min: 1000,
        },
        {
          label: "bubbleStyleJs",
          key: "bubbleStyleJs",
          valuetype: "textarea",
          value: "",
        },
        {
          label: "valueJs",
          key: "valueJs",
          valuetype: "textarea",
          value: "",
        },
        {
          label: "clickJs",
          key: "clickJs",
          valuetype: "textarea",
          value: "",
        },
      ],
    },
    {
      groupname: "interaction",
      items: [
        {
          label: "emitKey",
          key: "emitKey",
          valuetype: "text",
          value: "",
        },
        {
          label: "interactionClickJs",
          key: "interactionClickJs",
          valuetype: "textarea",
          value: "",
        },
      ],
    },
  ],
  scales: () => {
    let result = []
    // result.push({
    //   label: 'dr1',
    //   type: 'c'
    // })
    return result
  },
  defaultConfig: () => {
    let result = {
      fontSize: 12,
      rowHeight: 100,
    }

    return result
  },
}
