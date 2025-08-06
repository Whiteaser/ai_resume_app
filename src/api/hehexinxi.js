import { ElMessage } from 'element-plus'
import ServerAPI from '../utils/ServerAPI'
import ServerSDK from '@/utils/ServerSDK'

// 身份证识别
export const identifyIDCardService = async (arrayBuffer) => {
  // const url = 'https://api.textin.com/robot/v1.0/api/id_card' // 相对路径
  if (!ServerSDK.IsVip()) {
    ElMessage.error('请先成为高级会员')
    throw new Error('请先成为高级会员')
  }

  try {
    let uint8Array = new Uint8Array(arrayBuffer)
    let binaryString = Array.from(uint8Array)
      .map((char) => String.fromCharCode(char))
      .join('')
    let base64 = btoa(binaryString)
    // const response = await fetch(url, {
    //   method: 'POST',
    //   headers: {
    //     'x-ti-app-id': appId,
    //     'x-ti-secret-code': secretCode,
    //     'Content-Type': 'application/octet-stream'
    //   },
    //   body: arrayBuffer // 将 arrayBuffer 作为 body 传递
    // })
    let res = await ServerAPI.async_postRequest('UseAPIIdCard', {
      id_card: base64
    })
    if (res.code == 200) {
      console.log(res.data) // 根据实际响应结构处理数据
    } else {
      throw new Error('Network response was not ok.')
    }

    // const data = await response.json()
    return res.data.item_list // 返回处理后的数据
  } catch (error) {
    throw new Error('Error uploading file:', error)
  }
}

// 图片切边增强
export const ImageTrimEnhance = async (image) => {
  // const url = 'https://api.textin.com/ai/service/v1/crop_enhance_image'
  if (!ServerSDK.IsVip()) {
    ElMessage.error('请先成为高级会员')
    throw new Error('请先成为高级会员')
  }

  try {
    // const response = await fetch(url, {
    //   method: 'POST',
    //   headers: {
    //     'x-ti-app-id': appId,
    //     'x-ti-secret-code': secretCode,
    //     'Content-Type': 'image/png' // 添加 Content-Type 头部
    //   },
    //   body: image // 将 image 作为 body 传递
    // })

    // if (!response.ok) {
    //   throw new Error('Network response was not ok.')
    // }

    // const ret = await response.json() // 解析响应数据
    // const result = ret ? ret.result : {}

    let uint8Array = new Uint8Array(image)
    let binaryString = Array.from(uint8Array)
      .map((char) => String.fromCharCode(char))
      .join('')
    let base64 = btoa(binaryString)
    let res = await ServerAPI.async_postRequest('UseAPIEnhanceImg', {
      data: base64
    })
    if (res.code != 200) {
      throw new Error('Network response was not ok.')
    }
    const result = res.data ? res.data : {}
    const itemList =
      result.image_list && result.image_list[0] && result.image_list[0].image // 更新此处访问的属性名
    return itemList
  } catch (error) {
    console.error('Error:', error)
  }
}

// 通用文字识别
export const OCR = async (image) => {
  // const url = 'https://api.textin.com/ai/service/v2/recognize'
  if (!ServerSDK.IsVip()) {
    ElMessage.error('请先成为高级会员')
    throw new Error('请先成为高级会员')
  }

  try {
    // const response = await fetch(url, {
    //   method: 'POST',
    //   headers: {
    //     'x-ti-app-id': appId,
    //     'x-ti-secret-code': secretCode,
    //     'Content-Type': 'image/png' // 添加 Content-Type 头部
    //   },
    //   body: image // 将 image 作为 body 传递
    // })

    // if (!response.ok) {
    //   throw new Error('Network response was not ok.')
    // }
    let uint8Array = new Uint8Array(image)
    let binaryString = Array.from(uint8Array)
      .map((char) => String.fromCharCode(char))
      .join('')
    let base64 = btoa(binaryString)

    let res = await ServerAPI.async_postRequest('UseAPIUnivText', {
      data: base64
    })
    if (res.code != 200) {
      throw new Error('Network response was not ok.')
    }
    // const ret = await response.json() // 解析响应数据
    const result = res.data ? res.data : {}
    const itemList = result.lines.map((line) => line.text)
    console.log(itemList)
    return itemList
  } catch (error) {
    console.error('Error:', error)
  }
}

// Pdf转Word
// eslint-disable-next-line no-unused-vars
export const PdfToWord = async (fileData, filename) => {
  // const url = 'https://api.textin.com/ai/service/v1/file-convert/pdf-to-word'
  if (!ServerSDK.IsVip()) {
    ElMessage.error('请先成为高级会员')
    throw new Error('请先成为高级会员')
  }

  try {
    // const response = await fetch(url, {
    //   method: 'POST',
    //   headers: {
    //     'x-ti-app-id': appId,
    //     'x-ti-secret-code': secretCode,
    //     'Content-Type': 'application/octet-stream'
    //   },
    //   body: file
    // })
    let uint8Array = new Uint8Array(fileData)
    let binaryString = Array.from(uint8Array)
      .map((char) => String.fromCharCode(char))
      .join('')
    let base64 = btoa(binaryString)
    let res = await ServerAPI.async_postRequest('UseAPIPdfToWord', {
      data: base64
    })
    if (res.code != 200) {
      throw new Error('Network response was not ok.')
    }

    // const ret = await response.json() // 解析响应数据
    const result = res.data ? res.data : {}
    return result
  } catch (error) {
    console.error('Error:', error)
  }
}

// 图片转PDF
export const ImgToPdf = async (imageData) => {
  if (!ServerSDK.IsVip()) {
    ElMessage.error('请先成为高级会员')
    throw new Error('请先成为高级会员')
  }

  const url = 'https://api.textin.com/ai/service/v1/file-convert/image-to-pdf'
  const appId = 'ac4abb6ac3b11c41d6b2c936e38f369b'
  const secretCode = '9dfb4b73b0f06715ed37b77f9c58c663'
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'x-ti-app-id': appId,
        'x-ti-secret-code': secretCode,
        'Content-Type': 'application/json'
      },
      body: imageData
    })

    if (!response.ok) {
      throw new Error('Network response was not ok.')
    }

    const ret = await response.json() // 解析响应数据
    const result = ret ? ret.result : {}
    return result
  } catch (error) {
    console.error('Error:', error)
  }
}
