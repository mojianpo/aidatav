import * as XLSX from 'xlsx'

export async function readWorkbook(file) {
  if (!/\.xlsx?$/i.test(file.name)) throw Error('请选择 .xlsx 或 .xls 文件。')
  let book
  try {
    const bytes = new Uint8Array(await file.arrayBuffer())
    // XLSX.read 也会把普通文本识别成表格，先核对工作簿文件头。
    const signature = bytes[0] * 256 + bytes[1]
    if (![0x504b, 0xd0cf, 0x0908, 0x0904, 0x0902, 0x0900].includes(signature)) throw Error()
    book = XLSX.read(bytes, { type: 'array', cellHTML: false })
  } catch (error) {
    throw Error('无法读取 Excel，请确认文件未损坏且未加密。')
  }
  const sheets = []
  const empty = []
  for (const name of book.SheetNames) {
    const sheet = book.Sheets[name]
    const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, raw: false, blankrows: false, defval: null })
    if (!rows.length) empty.push(name)
    else sheets.push({ name, rows })
  }
  if (!sheets.length) throw Error('工作簿中没有可分析的数据。')
  return {
    name: file.name,
    count: sheets.length,
    summary: sheets.map(s => s.name + ' · ' + s.rows.length + ' 行').join('\n') +
      (empty.length ? '\n已跳过空表：' + empty.join('、') : ''),
    content: JSON.stringify(sheets)
  }
}
