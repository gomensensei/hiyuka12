// Optional, pre-cut local clips. A missing or unreadable file never blocks play.
(() => {
  'use strict'
  const files = new Map()
  const aliases = new Map([
    ['おかしいだろー', 'air'], ['あるある', 'quiz'], ['だ〜いちゅき', 'stamp'],
    ['だ~いちゅき', 'stamp'], ['だーいちゅき', 'stamp']
  ])
  const ext = /\.(mp3|wav|mp4|webm)$/i
  function key(value) {
    const name = String(value || '').normalize('NFKC').trim().replace(ext, '')
      .replace(/!+$/, '').replace(/さん$/, '').trim().toLowerCase()
    return aliases.get(name) || name
  }

  let db, current, muted = false, panel, message = '', busy = false
  // Local documents may share an origin with other files. Keep these in memory.
  async function restore() {
    if (location.protocol === 'file:') return
    try {
      db = await new Promise((resolve, reject) => {
        const req = indexedDB.open('hiyuka-ten-clips', 1)
        req.onupgradeneeded = () => req.result.createObjectStore('clips')
        req.onsuccess = () => resolve(req.result)
        req.onerror = req.onblocked = reject
      })
      db.onversionchange = () => { db.close(); db = null; render() }
      const saved = await new Promise((resolve, reject) => {
        const req = db.transaction('clips').objectStore('clips').getAll()
        req.onsuccess = () => resolve(req.result)
        req.onerror = reject
      })
      for (const file of saved) if (file instanceof File) files.set(key(file.name), file)
    } catch { db?.close(); db = null }
  }
  const ready = restore().then(render)

  async function save(id, file) {
    if (db) {
      await new Promise((resolve, reject) => {
        const tx = db.transaction('clips', 'readwrite')
        tx.oncomplete = resolve
        tx.onabort = reject
        const store = tx.objectStore('clips')
        if (file) store.put(file, id)
        else store.delete(id)
      })
    }
    if (file) files.set(id, file)
    else files.delete(id)
  }

  function stop() {
    if (!current) return
    const { el, url, timer } = current
    current = null
    window.SFX?.soundtrack(false)
    clearTimeout(timer)
    el.onplaying = el.onended = el.onerror = null
    el.hidden = true
    el.ontimeupdate=null
    el.pause()
    el.removeAttribute('src')
    el.load()
    if(url.startsWith('blob:'))URL.revokeObjectURL(url)
  }
  function play(id, video, quiet = muted, preset = '') {
    const file = files.get(key(id))
    if (!file&&!preset) return false
    stop()
    const el = video || new Audio()
    const item = { el, url: file?URL.createObjectURL(file):window.tenArt?.[preset]||preset }
    current = item
    window.SFX?.soundtrack(true)
    el.volume=1
    function finish() { if (current === item) stop() }
    function failed() {
      if (current !== item) return
      finish()
      message = '無法播放「' + (file?.name||id) + '」，請檢查檔案及瀏覽器支援的格式。'
      render()
    }
    item.timer = setTimeout(finish, file?7000:15000)
    el.hidden = true
    el.playsInline = true
    el.muted = !!quiet
    // Keep all answers audio only, including user-imported video containers.
    el.onplaying = () => { el.hidden = true }
    if(file)el.ontimeupdate=()=>{
      const t=el.currentTime,d=Math.min(7,el.duration||7)
      el.volume=Math.max(0,Math.min(1,.36+t*4,(d-t)*4))
    }
    el.onended = finish
    el.onerror = failed
    el.src = item.url
    try { el.play()?.catch(failed) }
    catch { failed(); return false }
    return true
  }
  function mute(value) {
    muted = !!value
    if (current) current.el.muted = muted
  }

  // Test the container before replacing a working clip. No playback or upload.
  function readable(file) {
    return new Promise(resolve => {
      const video = document.createElement('audio')
      const url = URL.createObjectURL(file)
      const timer = setTimeout(() => done(false), 3500)
      function done(ok) {
        clearTimeout(timer)
        video.onloadedmetadata = video.onerror = null
        video.removeAttribute('src')
        video.load()
        URL.revokeObjectURL(url)
        resolve(ok)
      }
      video.preload = 'metadata'
      video.onloadedmetadata = () => done(video.duration > 0)
      video.onerror = () => done(false)
      video.src = url
    })
  }
  async function add(input) {
    const picks = Array.from(input.files)
    input.value = ''
    if (!picks.length || busy) return
    busy = true
    message = '正在檢查檔案…'
    render()
    await ready
    const skipped = []
    let imported = 0
    for (const file of picks) {
      const id = key(file.name)
      try {
        if (!id || !ext.test(file.name) || !file.size || !(await readable(file))) {
          skipped.push(file.name)
          continue
        }
        await save(id, file)
        imported++
      } catch { skipped.push(file.name) }
    }
    message = '已匯入 ' + imported + ' 個檔案。'
    if (skipped.length) message += '未能匯入「' + skipped.join('」、「') + '」，請檢查格式及可用空間。'
    busy = false
    render()
  }
  async function remove(id) {
    if (busy) return
    busy = true
    render()
    try {
      await save(id, null)
      message = '已移除遊戲內的副本，原檔不受影響。'
    } catch { message = '移除失敗，請稍後再試。' }
    busy = false
    render()
  }
  function render() {
    if (!panel) return
    const { summary, input, storage, status, list } = panel
    summary.textContent = '自訂語音及答題片段' + (files.size ? '（' + files.size + '）' : '（選用）')
    storage.textContent = db ? '檔案只儲存在此瀏覽器，不會上傳。' : '檔案不會上傳，重新載入頁面後須再次匯入。'
    status.textContent = message
    input.disabled = busy
    list.replaceChildren()
    for (const [id, file] of files) {
      const row = document.createElement('div')
      row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:9px'
      const button = document.createElement('button')
      button.type = 'button'
      button.disabled = busy
      button.style.cssText = 'font-size:14px;flex:none;padding:3px 10px;border-width:2px;box-shadow:0 2px var(--ink)'
      button.textContent = '移除'
      button.setAttribute('aria-label', '移除 ' + file.name)
      button.onclick = () => remove(id)
      row.append(file.name, button)
      list.append(row)
    }
  }
  function bind(container) {
    panel?.details.remove()
    const details = document.createElement('details')
    details.style.cssText = 'min-width:0;overflow-wrap:anywhere;font-size:15px;line-height:1.55'
    details.innerHTML = `
      <summary style="cursor:pointer;color:#007e87"></summary>
      <p>請先剪好片段，每段最多播放 7 秒。可同時選取多個 MP3、WAV、MP4 或 WebM 檔案。同名片段會被取代。</p>
      <p>stamp.mp3　だ〜いちゅき<br>air.mp3　おかしいだろー！<br>quiz.mp3　あるある</p>
      <p>答對後播放的片段請以題目暱稱命名，例如「れみたん.mp4」。「さん」可以省略。</p>
      <input type="file" multiple accept=".mp3,.wav,.mp4,.webm" aria-label="選取本機片段" style="width:100%;font:inherit;margin:10px 0 6px">
      <small style="display:block"></small>
      <div role="status" style="color:#8a4254"></div>
      <div data-files></div>`
    const get = selector => details.querySelector(selector)
    const input = get('input')
    input.onchange = () => add(input)
    panel = { details, input, summary: get('summary'), storage: get('small'), status: get('[role=status]'), list: get('[data-files]') }
    container.append(details)
    render()
  }
  window.addEventListener('pagehide', stop)
  window.Clips = Object.freeze({ bind, play, stop, mute, has: id => files.has(key(id)), active: () => !!current })
})()
