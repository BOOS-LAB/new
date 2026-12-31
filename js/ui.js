const UI = {
  hearts: 0,
  totalHearts: 5,
  soniyeMet: false,
  updateHUD() {
    document.getElementById('hudHearts').textContent = this.hearts;
    document.getElementById('hudCoins').textContent = this.hearts * 10;
  },
  setObjective(text) {
    document.getElementById('objective').textContent = text;
  },
  showDialogue(name, text) {
    document.getElementById('dialogueName').textContent = name;
    document.getElementById('dialogueText').textContent = text;
    document.getElementById('dialoguePopup').classList.add('show');
  },
  hideDialogue() {
    document.getElementById('dialoguePopup').classList.remove('show');
  },
  showWin() {
    document.getElementById('winScreen').classList.add('show');
  },
  hideLoading() {
    document.getElementById('loading').classList.add('hide');
  },
  showActionBtn() {
    document.getElementById('actionBtn').classList.add('show');
  },
  hideActionBtn() {
    document.getElementById('actionBtn').classList.remove('show');
  },
  showCarHud() {
    document.getElementById('carHud').style.display = 'flex';
  },
  hideCarHud() {
    document.getElementById('carHud').style.display = 'none';
  }
};