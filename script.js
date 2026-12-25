// #region elements
const rateBtn5 = document.getElementById('rateBtn5')
const rateBtn4 = document.getElementById('rateBtn4')
const rateBtn3 = document.getElementById('rateBtn3')
const rateBtn2 = document.getElementById('rateBtn2')
const weightBlock = document.getElementById('weightBlock')
const weightCheck = document.querySelector('.add__weight-switch')
const weightBtn1 = document.getElementById('weightBtn1')
const weightBtn2 = document.getElementById('weightBtn2')
const weightBtn3 = document.getElementById('weightBtn3')
const range = document.getElementById('range')
const rangeValue = document.getElementById('rangeValue')
const addBtn = document.getElementById('addBtn')
const arrow = document.getElementById('arrow')
const ratesList = document.getElementById('ratesList')
const statsMain = document.querySelector('.stats__main')
let rateBlocks = document.getElementsByClassName('rates__block')
let allRatesValue = document.querySelector('.stats__main span')
const allRatesValue1 = (document.querySelectorAll('.stats__main span'))[1]
const allRatesMidValue = document.querySelector('.stats__mid span')
const statsList = document.getElementsByClassName('stats__list')
const mainRate = document.getElementsByClassName('stats__main-rate')
let valueMain5 = document.getElementById('valueMain5')
const valueMain51 = document.getElementById('valueMain51')
const value51 = document.getElementById('value51')
const value52 = document.getElementById('value52')
const value53 = document.getElementById('value53')
let valueMain4 = document.getElementById('valueMain4')
const valueMain41 = document.getElementById('valueMain41')
const value41 = document.getElementById('value41')
const value42 = document.getElementById('value42')
const value43 = document.getElementById('value43')
let valueMain3 = document.getElementById('valueMain3')
const valueMain31 = document.getElementById('valueMain31')
const value31 = document.getElementById('value31')
const value32 = document.getElementById('value32')
const value33 = document.getElementById('value33')
let valueMain2 = document.getElementById('valueMain2')
const valueMain21 = document.getElementById('valueMain21')
const value21 = document.getElementById('value21')
const value22 = document.getElementById('value22')
const value23 = document.getElementById('value23')
const resetBtn = document.querySelector('#resetBtn')
let subList = document.querySelectorAll('sub')
const footerInput = document.getElementById('footerInput');
const footerBtn = document.getElementById('footerBtn');
const fpMain = document.getElementById('fp-main');
const fpFooter = document.getElementById('fp-footer');
const fpFI = document.querySelectorAll('.fp-fast-inp');
const fpDM = document.querySelectorAll('.fp-dark-mode');
const FIBtn51 = document.getElementById('FIBtn51');
const FIBtn41 = document.getElementById('FIBtn41');
const FIBtn31 = document.getElementById('FIBtn31');
const FIBtn21 = document.getElementById('FIBtn21');
const FIBtn52 = document.getElementById('FIBtn52');
const FIBtn42 = document.getElementById('FIBtn42');
const FIBtn32 = document.getElementById('FIBtn32');
const FIBtn22 = document.getElementById('FIBtn22');
const FIBtn53 = document.getElementById('FIBtn53');
const FIBtn43 = document.getElementById('FIBtn43');
const FIBtn33 = document.getElementById('FIBtn33');
const FIBtn23 = document.getElementById('FIBtn23');
const addCont = document.getElementById('addCont');
const addFI = document.getElementById('add-FI');
// #endregion

// #region lets
let Rates = [] //{rate: 5, weight: 1, status: true}
let miniStats = {
    rates5: {
        main: 0,
        main1: 0,
        s1: 0,
        s2: 0,
        s3: 0,
    },
    rates4: {
        main: 0,
        main1: 0,
        s1: 0,
        s2: 0,
        s3: 0,
    },
    rates3: {
        main: 0,
        main1: 0,
        s1: 0,
        s2: 0,
        s3: 0,
    },
    rates2: {
        main: 0,
        main1: 0,
        s1: 0,
        s2: 0,
        s3: 0,
    },
}

let rateCount = 5
let weightCount = 1
let rangeCount = 1

let isWeightToggle = 1
let allRates = 0
let allRates1 = 0
let midRate = '0.00'
let deleteTimeout
let deleteTimeout1
let isCollapsed = 0
let resetTimer = -1
let lastAction = Date.now()
let isSave = 1
let isNullHint = 0
let fullReset

let isHideFP = false
let isFastMode = false
let isDarkMode = false

const darkTheme = {
    '--bg-page': 'rgb(22, 22, 22)',
    '--text-main': 'rgb(240, 240, 240)',

    '--header-bg': 'rgb(12, 12, 12)',
    '--header-text': 'rgb(245, 245, 245)',

    '--btn-bg': 'rgb(48, 48, 48)',
    '--btn-text': 'rgb(240, 240, 240)',
    '--btn-border': 'rgb(85, 85, 85)',
    '--btn-active-bg': 'rgb(72, 72, 72)',

    '--accent-color': 'rgb(165, 165, 165)',
    '--text-muted': 'rgb(160, 160, 160)',

    '--range-track-bg': 'rgb(52, 52, 52)',
    '--range-thumb-bg': 'rgb(185, 185, 185)',

    '--selected-border': 'rgb(255, 95, 95)',
    '--delete-shadow': 'rgb(255, 95, 95)',

    '--arrow-bg': 'transparent',
    '--arrow-border': 'rgb(240, 240, 240)',

    '--rate-block-bg': 'rgb(75, 75, 75)',
    '--rate-block-text': 'rgb(250, 250, 250)',
    '--rate-block-border': 'rgb(145, 145, 145)',

    '--disabled-bg': 'rgb(24, 24, 24)',
    '--disabled-text': 'rgb(90, 90, 90)',
    '--disabled-border': 'rgb(48, 48, 48)',

    '--footer-bg': 'rgb(12, 12, 12)',
    '--footer-text': 'rgb(160, 160, 160)',
    '--footer-border': 'rgb(55, 55, 55)',
    '--footer-input-bg': 'rgb(38, 38, 38)',
    '--footer-input-text': 'rgb(240, 240, 240)',
    '--footer-input-border': 'rgb(80, 80, 80)',
    '--footer-placeholder': 'rgb(125, 125, 125)',
    '--footer-btn-bg': 'rgb(48, 48, 48)',
    '--footer-btn-text': 'rgb(230, 230, 230)',
    '--footer-btn-border': 'rgb(80, 80, 80)'
}
const lightTheme = {
    '--bg-page': 'white',
    '--text-main': 'black',

    '--header-bg': 'black',
    '--header-text': 'white',

    '--btn-bg': 'rgb(230, 230, 230)',
    '--btn-text': 'black',
    '--btn-border': 'lightgray',
    '--btn-active-bg': 'lightgray',

    '--accent-color': 'gray',
    '--text-muted': 'gray',

    '--range-track-bg': 'rgb(230, 230, 230)',
    '--range-thumb-bg': 'gray',

    '--selected-border': 'red',
    '--delete-shadow': 'red',

    '--arrow-bg': 'white',
    '--arrow-border': 'black',

    '--rate-block-bg': 'rgb(225, 225, 225)',
    '--rate-block-text': 'black',
    '--rate-block-border': 'rgb(120, 120, 120)',

    '--disabled-bg': 'rgb(247, 247, 247)',
    '--disabled-text': 'rgb(175, 175, 175)',
    '--disabled-border': 'rgb(215, 215, 215)',

    '--footer-bg': 'black',
    '--footer-text': 'gray',
    '--footer-border': 'gray',
    '--footer-input-bg': 'rgb(90, 90, 90)',
    '--footer-input-text': 'white',
    '--footer-input-border': 'gray',
    '--footer-placeholder': 'gray',
    '--footer-btn-bg': 'rgb(90, 90, 90)',
    '--footer-btn-text': 'lightgray',
    '--footer-btn-border': 'gray'
}
// #endregion

// #region functions
function saveProgress() {
    localStorage.Rates = JSON.stringify(Rates)
    localStorage.miniStats = JSON.stringify(miniStats)
    localStorage.rateCount = rateCount
    localStorage.weightCount = weightCount
    localStorage.rangeCount = rangeCount
    localStorage.isWeightToggle = isWeightToggle
    localStorage.allRates = allRates
    localStorage.allRates1 = allRates1
    localStorage.midRate = midRate
    localStorage.isCollapsed = isCollapsed
    localStorage.resetTimer = resetTimer
    localStorage.lastAction = lastAction
    localStorage.isSave = isSave
    localStorage.isHideFP = isHideFP
    localStorage.isFastMode = isFastMode
    localStorage.isDarkMode = isDarkMode

    // timerAction()
}

function loadProgress() {
    if(localStorage.length > 0){
        Rates = localStorage.Rates ? JSON.parse(localStorage.Rates) : []
        miniStats = localStorage.miniStats ? JSON.parse(localStorage.miniStats) : {}
        rateCount = localStorage.rateCount ? +localStorage.rateCount : 5
        weightCount = localStorage.weightCount ? +localStorage.weightCount : 1
        rangeCount = localStorage.rangeCount ? +localStorage.rangeCount : 1
        isWeightToggle = localStorage.isWeightToggle ? +localStorage.isWeightToggle : 1
        allRates = localStorage.allRates ? +localStorage.allRates : 0
        allRates1 = localStorage.allRates1 ? +localStorage.allRates1 : 0
        midRate = localStorage.midRate ? localStorage.midRate : 0
        isCollapsed = localStorage.isCollapsed ? +localStorage.isCollapsed : 0
        resetTimer = localStorage.resetTimer ? +localStorage.resetTimer : -1
        lastAction = localStorage.lastAction ? +localStorage.lastAction : Date.now()
        isSave = localStorage.isSave ? +localStorage.isSave : 1
        isHideFP = JSON.parse(localStorage.getItem('isHideFP')) ?? isHideFP
        isFastMode = JSON.parse(localStorage.getItem('isFastMode')) ?? isFastMode
        isDarkMode = JSON.parse(localStorage.getItem('isDarkMode')) ?? isDarkMode


        if(Rates.length > 0 ){
            for(i = 0; i < Rates.length; i++){
                let newRate = document.createElement('div')
                newRate.classList.add('rates__block')
                newRate.innerHTML = `<div class="rates__rate">${Rates[i].rate}</div><sub class="rates__weight">${Rates[i].weight}</sub>`
                if(!Rates[i].status){
                    newRate.classList.add('disabled')
                }
                ratesList.append(newRate)
            }
        }
        
        timerAction('load')
        updatePage()
        toggleCollapsed(isCollapsed)
    }
    else{
        updatePage()
    }
}

function hideFP(value){
    if(value == true){
        fpMain.style.display = 'none'
        fpFooter.style.display = 'block'
        isHideFP = true
    }
    else{
        fpMain.style.display = 'block'
        fpFooter.style.display = 'none'
        isHideFP = false
    }
    saveProgress()
}

function applyTheme(theme) {
    const root = document.documentElement;
    for (const [variable, value] of Object.entries(theme)) {
        root.style.setProperty(variable, value);
    }
    saveProgress()
}

function statsEdit() {
    allRatesValue.textContent = allRates
    allRates = Rates.length
    allRates1 = 0
    let midRatePreRes = 0
    let midRatePreDevider = 0
    for(el of Rates){
        if(!el.status){
            allRates -= 1
        }
        else{
            allRates1 += el.weight
            allRatesValue1.textContent = allRates1

            midRatePreRes += el.rate * el.weight
            midRatePreDevider += el.weight
        }
    }
    midRate = !isNaN((midRatePreRes / midRatePreDevider).toFixed(2)) ? (midRatePreRes / midRatePreDevider).toFixed(2) : '0.00'
    allRatesMidValue.textContent = midRate

    miniStats = {
        rates5: {
            main: 0,
            main1: 0,
            s1: 0,
            s2: 0,
            s3: 0,
        },
        rates4: {
            main: 0,
            main1: 0,
            s1: 0,
            s2: 0,
            s3: 0,
        },
        rates3: {
            main: 0,
            main1: 0,
            s1: 0,
            s2: 0,
            s3: 0,
        },
        rates2: {
            main: 0,
            main1: 0,
            s1: 0,
            s2: 0,
            s3: 0,
        },
    }   
    for(el of Rates){
        switch(el.rate){
            case 5:
                miniStats.rates5.main += 1
                miniStats.rates5.main1 += el.weight

                miniStats.rates5.s1 += el.weight == 1 ? 1 : 0
                miniStats.rates5.s2 += el.weight == 2 ? 1 : 0
                miniStats.rates5.s3 += el.weight == 3 ? 1 : 0
                break
            case 4:
                miniStats.rates4.main += 1
                miniStats.rates4.main1 += el.weight

                miniStats.rates4.s1 += el.weight == 1 ? 1 : 0
                miniStats.rates4.s2 += el.weight == 2 ? 1 : 0
                miniStats.rates4.s3 += el.weight == 3 ? 1 : 0
                break
            case 3:
                miniStats.rates3.main += 1
                miniStats.rates3.main1 += el.weight

                miniStats.rates3.s1 += el.weight == 1 ? 1 : 0
                miniStats.rates3.s2 += el.weight == 2 ? 1 : 0
                miniStats.rates3.s3 += el.weight == 3 ? 1 : 0
                break
            case 2:
                miniStats.rates2.main += 1
                miniStats.rates2.main1 += el.weight

                miniStats.rates2.s1 += el.weight == 1 ? 1 : 0
                miniStats.rates2.s2 += el.weight == 2 ? 1 : 0
                miniStats.rates2.s3 += el.weight == 3 ? 1 : 0
                break
        }
    }
}

function updatePage() {
    switch(rateCount){
        case 5:
            rateBtn5.classList.add('selected')
            rateBtn4.classList.remove('selected')
            rateBtn3.classList.remove('selected')
            rateBtn2.classList.remove('selected')
            break
        case 4:
            rateBtn5.classList.remove('selected')
            rateBtn4.classList.add('selected')
            rateBtn3.classList.remove('selected')
            rateBtn2.classList.remove('selected')
            break
        case 3:
            rateBtn5.classList.remove('selected')
            rateBtn4.classList.remove('selected')
            rateBtn3.classList.add('selected')
            rateBtn2.classList.remove('selected')
            break
        case 2:
            rateBtn5.classList.remove('selected')
            rateBtn4.classList.remove('selected')
            rateBtn3.classList.remove('selected')
            rateBtn2.classList.add('selected')
            break
    }
    switch(weightCount){
        case 1:
            weightBtn1.classList.add('selected')
            weightBtn2.classList.remove('selected')
            weightBtn3.classList.remove('selected')
            break
        case 2:
            weightBtn1.classList.remove('selected')
            weightBtn2.classList.add('selected')
            weightBtn3.classList.remove('selected')
            break
        case 3:
            weightBtn1.classList.remove('selected')
            weightBtn2.classList.remove('selected')
            weightBtn3.classList.add('selected')
            break
    }
    range.value = rangeCount
    rangeValue.textContent = rangeCount

    if(Rates.length == 0 && isNullHint == 0){
        ratesList.textContent = ''
        let nullRate = document.createElement('div')
        nullRate.classList.add('nullRate')
        nullRate.innerHTML = 'Здесь пока ничего нет<br>Добавьте оценки выше'
        nullRate.style.textAlign = 'center'
        nullRate.style.userSelect = 'none'
        ratesList.append(nullRate)
        isNullHint = 1
    }
    else if(Rates.length >= 1){
        if(document.getElementsByClassName('nullRate')[0]){
            (document.getElementsByClassName('nullRate')[0]).remove()
            isNullHint = 0
        }
    }

    if(!isWeightToggle){
        weightCheck.checked = 0
        weightCount = 1
        weightBlock.style.display = 'none'
        for(el of subList){
            el.style.display = 'none'
        }
        for(el of statsList){
            el.style.display = 'none'
        }
        for(el of mainRate){
            el.innerHTML = el.innerHTML.slice(0, 34)
        }
        valueMain5 = document.getElementById('valueMain5')
        valueMain4 = document.getElementById('valueMain4')
        valueMain3 = document.getElementById('valueMain3')
        valueMain2 = document.getElementById('valueMain2')
        
        statsMain.innerHTML = statsMain.innerHTML.slice(0, 21)
        allRatesValue = document.querySelector('.stats__main span')
        allRatesValue.textContent = allRates
        allRatesValue1.textContent = allRates1
        allRatesMidValue.textContent = midRate
    }
    else{
        allRatesValue = document.querySelector('.stats__main span')
        allRatesValue.textContent = allRates
        allRatesValue1.textContent = allRates1
        allRatesMidValue.textContent = midRate
    }

    valueMain5.textContent = miniStats.rates5.main
    valueMain4.textContent = miniStats.rates4.main
    valueMain3.textContent = miniStats.rates3.main
    valueMain2.textContent = miniStats.rates2.main

    valueMain51.textContent = miniStats.rates5.main1
    valueMain41.textContent = miniStats.rates4.main1
    valueMain31.textContent = miniStats.rates3.main1
    valueMain21.textContent = miniStats.rates2.main1

    value51.textContent = miniStats.rates5.s1
    value52.textContent = miniStats.rates5.s2
    value53.textContent = miniStats.rates5.s3

    value41.textContent = miniStats.rates4.s1
    value42.textContent = miniStats.rates4.s2
    value43.textContent = miniStats.rates4.s3

    value31.textContent = miniStats.rates3.s1
    value32.textContent = miniStats.rates3.s2
    value33.textContent = miniStats.rates3.s3

    value21.textContent = miniStats.rates2.s1
    value22.textContent = miniStats.rates2.s2
    value23.textContent = miniStats.rates2.s3

    if(isFastMode){
        addCont.style.display = 'none'
        addFI.style.display = 'flex'

        for(el of fpFI){
            el.checked = true
        }
    }
    else{
        addCont.style.display = 'flex'
        addFI.style.display = 'none'

        for(el of fpFI){
            el.checked = false
        }
    }

    if(isDarkMode){
        for(el of fpDM){
            el.checked = true
        }
    }
    else{
        for(el of fpDM){
            el.checked = false
        }
    }

    footerInput.setAttribute('placeholder', resetTimer)
    applyTheme(isDarkMode ? darkTheme : lightTheme)
    hideFP(isHideFP)
    saveProgress()
    timerAction()
}

function fullResetFunc() {
    if(confirm('Сбросить абсолютно все данные?')){
        localStorage.clear()
        Rates = []
        miniStats = {
            rates5: {
                main: 0,
                main1: 0,
                s1: 0,
                s2: 0,
                s3: 0,
            },
            rates4: {
                main: 0,
                main1: 0,
                s1: 0,
                s2: 0,
                s3: 0,
            },
            rates3: {
                main: 0,
                main1: 0,
                s1: 0,
                s2: 0,
                s3: 0,
            },
            rates2: {
                main: 0,
                main1: 0,
                s1: 0,
                s2: 0,
                s3: 0,
            },
        }
        rateCount = 5
        weightCount = 1
        rangeCount = 1
        isWeightToggle = 1
        allRates = 0
        allRates1 = 0
        midRate = '0.00'
        isCollapsed = 0
        resetTimer = -1
        lastAction = Date.now()
        isSave = 1
        isHideFP = false
        isDarkMode = false
        isFastMode = false
        // console.log(isFastMode)
        updatePage()
    }
}

function resetProgress() {
    localStorage.removeItem('Rates')
    localStorage.removeItem('rateCount')
    localStorage.removeItem('weightCount')
    localStorage.removeItem('rangeCount')
    localStorage.removeItem('allRates')
    localStorage.removeItem('allRates1')
    localStorage.removeItem('midRate')
    localStorage.removeItem('isCollapsed')
    Rates = []
    rateCount = 5
    weightCount = 1
    rangeCount = 1
    ratesList.textContent = ''
    allRates = 0
    allRates1 = 0
    midRate = 0
    miniStats = {
        rates5: {
            main: 0,
            main1: 0,
            s1: 0,
            s2: 0,
            s3: 0,
        },
        rates4: {
            main: 0,
            main1: 0,
            s1: 0,
            s2: 0,
            s3: 0,
        },
        rates3: {
            main: 0,
            main1: 0,
            s1: 0,
            s2: 0,
            s3: 0,
        },
        rates2: {
            main: 0,
            main1: 0,
            s1: 0,
            s2: 0,
            s3: 0,
        },
    }
    isCollapsed = 0
    isNullHint = 0
    toggleCollapsed(0)
    statsEdit()
    updatePage()
}

function toggleCollapsed(flag) {
    if(flag == undefined){
        flag = !isCollapsed
    }
    if(flag){
        // for(el of ratesList.children){
        //     el.style.display = 'none'
        // }
        arrow.classList.add('collapsed')
        ratesList.classList.add('collapsed')
        // ratesList.style.height = '5px'
        // ratesList.style.backgroundColor = 'black'
        isCollapsed = 1
    }
    else{
        // for(el of ratesList.children){
        //     el.style.display = 'flex'
        // }
        arrow.classList.remove('collapsed')
        ratesList.classList.remove('collapsed')
        // ratesList.style.height = 'auto'
        // ratesList.style.backgroundColor = 'transparent'
        isCollapsed = 0
    }
    saveProgress()
}

function timerAction(act) {
    switch(act) {
        case undefined:
            act = 'save'
            lastAction = Date.now()
            saveProgress()
            break
        case 'save':
            lastAction = Date.now()
            saveProgress()
            break
        case 'load':
            switch(resetTimer) {
                case -1:
                    // console.log(true + '')
                    isSave = 1
                    saveProgress()
                    break
                case 0:
                    // console.log(false + '')
                    isSave = 0
                    resetProgress()
                    saveProgress()
                    break
                default:
                    if(lastAction > Date.now() - 3600000 * resetTimer){
                        // console.log(true)
                        isSave = 1
                        saveProgress()
                    }
                    else {
                        // console.log(false)
                        isSave = 0
                        resetProgress()
                        saveProgress()
                    }
                    break
            }
        default:
            return
    }


}
// #endregion

// #region eventListners

for(el of fpFI){
    el.addEventListener('click', () => {
        if(!isFastMode){
            isFastMode = true
            addCont.style.display = 'none'
            addFI.style.display = 'flex'

            for(el of fpFI){
                el.checked = true
            }

            if(isWeightToggle){
                for(el of document.querySelectorAll('.addFI__table tr')){
                    if(!el.classList.contains('first')){
                        el.classList.remove('hide')
                    }
                }
            }
            else{
                for(el of document.querySelectorAll('.addFI__table tr')){
                    if(!el.classList.contains('first')){
                        el.classList.add('hide')
                    }
                }
            }
        }
        else{
            isFastMode = false
            addCont.style.display = 'flex'
            addFI.style.display = 'none'

            for(el of fpFI){
                el.checked = false
            }
        }
        saveProgress()
    })
}

for(el of fpDM){
    el.addEventListener('click', () => {
        if(!isDarkMode){
            isDarkMode = true

            for(el of fpDM){
                el.checked = true
            }

            applyTheme(darkTheme)
        }
        else{
            isDarkMode = false

            for(el of fpDM){
                el.checked = false
            }
            
            applyTheme(lightTheme)
        }
        saveProgress()
    })
}

// #region add
rateBtn5.addEventListener('click', () => {
    rateBtn5.classList.add('selected')
    rateBtn4.classList.remove('selected')
    rateBtn3.classList.remove('selected')
    rateBtn2.classList.remove('selected')
    rateCount = 5
    saveProgress()
})
rateBtn4.addEventListener('click', () => {
    rateBtn5.classList.remove('selected')
    rateBtn4.classList.add('selected')
    rateBtn3.classList.remove('selected')
    rateBtn2.classList.remove('selected')
    rateCount = 4
    saveProgress()
})
rateBtn3.addEventListener('click', () => {
    rateBtn5.classList.remove('selected')
    rateBtn4.classList.remove('selected')
    rateBtn3.classList.add('selected')
    rateBtn2.classList.remove('selected')
    rateCount = 3
    saveProgress()
})
rateBtn2.addEventListener('click', () => {
    rateBtn5.classList.remove('selected')
    rateBtn4.classList.remove('selected')
    rateBtn3.classList.remove('selected')
    rateBtn2.classList.add('selected')
    rateCount = 2
    saveProgress()
})

weightBtn1.addEventListener('click', () => {
    weightBtn1.classList.add('selected')
    weightBtn2.classList.remove('selected')
    weightBtn3.classList.remove('selected')
    weightCount = 1
    saveProgress()
})
weightBtn2.addEventListener('click', () => {
    weightBtn1.classList.remove('selected')
    weightBtn2.classList.add('selected')
    weightBtn3.classList.remove('selected')
    weightCount = 2
    saveProgress()
})
weightBtn3.addEventListener('click', () => {
    weightBtn1.classList.remove('selected')
    weightBtn2.classList.remove('selected')
    weightBtn3.classList.add('selected')
    weightCount = 3
    saveProgress()
})

range.addEventListener('input', () => {
    rangeCount = range.value
    rangeValue.textContent = rangeCount
    saveProgress()
})

addBtn.addEventListener('click', () => {
    thisRate = {
        rate: rateCount,
        weight: weightCount,
        status: true,
    }

    for(i = 0; i < rangeCount; i++){
        Rates.push({...thisRate})
        
        let newRate = document.createElement('div')
        newRate.classList.add('rates__block')
        newRate.innerHTML = `<div class="rates__rate">${rateCount}</div><sub class="rates__weight">${weightCount}</sub>`
        ratesList.append(newRate)
    }

    if(!isWeightToggle){
        subList = document.querySelectorAll('sub')
        for(el of subList){
            el.style.display = 'none'
        }
    }
    statsEdit()
    updatePage()
    toggleCollapsed(isCollapsed)
    saveProgress()
})
// #endregion

// #region FIadd

for(let i = 2; i <= 5; i++){
    for(let ii = 1; ii <= 3; ii++){
        eval(`
            FIBtn${i}${ii}.addEventListener('click', () => {
                thisRate = {
                    rate: ${i},
                    weight: ${ii},
                    status: true,
                }

                Rates.push({...thisRate})
                
                let newRate = document.createElement('div')
                newRate.classList.add('rates__block')
                newRate.innerHTML = \`<div class="rates__rate">${i}</div><sub class="rates__weight">${ii}</sub>\`
                ratesList.append(newRate)

                if(!isWeightToggle){
                    subList = document.querySelectorAll('sub')
                    for(el of subList){
                        el.style.display = 'none'
                    }
                }
                statsEdit()
                updatePage()
                toggleCollapsed(isCollapsed)
                saveProgress()
            })
        `)
    }   
}

// #endregion

weightCheck.addEventListener('change', () => {
    if(isWeightToggle){
        let isChecked = confirm('Вы действительно хотите выключить вес оценок? Все ранее добавленные оценки будут сброшены!')
        if(isChecked){
            weightCheck.checked = 0
            isWeightToggle = 0
            weightCount = 1
            weightBlock.style.display = 'none'
            resetProgress()
            saveProgress()
        }
        else{
            weightCheck.checked = 1
        }
    }
    else{
        let isChecked = confirm('Вы действительно хотите включить вес оценок? Все ранее добавленные оценки будут сброшены!')
        if(isChecked){
            weightCheck.checked = 1
            isWeightToggle = 1
            weightCount = 1
            weightBlock.style.display = 'flex'
            for(el of subList){
                el.style.display = 'inline'
            }
            for(el of statsList){
                el.style.display = 'block'
            }
            for(el of mainRate){
                el.innerHTML = el.innerHTML + ' (<span id="valueMain21">0<sub>1</sub></span>):'
            }
            statsMain.innerHTML = statsMain.innerHTML + ' (<span>0</span><sub>1</sub>)'
            resetProgress()
            saveProgress()
        }
        else{
            weightCheck.checked = 0
        }
    }

})

// #region rates
resetBtn.addEventListener('click', () => {
    if(confirm('Вы действительно хотите удалить всю статистику и оценки?')){
        resetProgress()
    }
})

ratesList.addEventListener('click', (event) => {
    let element = (event.target).closest('.rates__block')
    // console.log(element)
    // console.log((element.classList.contains('disabled')))
    if(element){
        // console.log(element)
        element.classList.toggle('disabled')
        // console.log(Array.from((element.parentElement).querySelectorAll('.rates__block')).indexOf(element))
        if(element.classList.contains('disabled')){
            Rates[(Array.from(rateBlocks).indexOf(element))].status = false
        }
        else{
            Rates[(Array.from(rateBlocks).indexOf(element))].status = true
        }
        
        statsEdit()
        updatePage()
    }
})

ratesList.addEventListener('mousedown', (event) => {
    let element = (event.target).closest('.rates__block')
    if(!element){
        return
    }
    deleteTimeout = setTimeout(() => {
        element.classList.add('delete')
        deleteTimeout1 = setTimeout(() => {
            Rates.splice((Array.from((element.parentElement).querySelectorAll('.rates__block')).indexOf(element)), 1)
            element.remove()
            statsEdit()
            updatePage()
        }, 250)
    }, 250)
})
ratesList.addEventListener('mouseup', (event) => {
    let element = (event.target).closest('.rates__block')
    if(element != null){
        element.classList.remove('delete')
        clearTimeout(deleteTimeout)
        clearTimeout(deleteTimeout1)
    }
})

ratesList.addEventListener('touchstart', (event) => {
    let element = (event.target).closest('.rates__block')
    if(!element){
        return
    }
    deleteTimeout = setTimeout(() => {
        element.classList.add('delete')
        deleteTimeout1 = setTimeout(() => {
            Rates.splice((Array.from((element.parentElement).querySelectorAll('.rates__block')).indexOf(element)), 1)
            element.remove()
            statsEdit()
            updatePage()
        }, 250)
    }, 250)
})
ratesList.addEventListener('touchend', (event) => {
    let element = (event.target).closest('.rates__block')
    if(element != null){
        element.classList.remove('delete')
        clearTimeout(deleteTimeout)
        clearTimeout(deleteTimeout1)
    }
})
// #endregion

arrow.addEventListener('click', () => {
    toggleCollapsed()
})

footerBtn.addEventListener('click', () => {
    if(footerInput.value == undefined || footerInput.value == ''){
        return
    }
    if(footerInput.value >= -1){
        resetTimer = +footerInput.value
        footerInput.value = ''
        footerInput.setAttribute('placeholder', resetTimer)
        timerAction()
    }
    else{
        footerInput.value = ''
    }
})
footerInput.addEventListener('keyup', (event) => {
    if(event.code === 'Enter'){
        if(footerInput.value == undefined || footerInput.value == ''){
            return
        }
        if(footerInput.value >= -1){
            resetTimer = +footerInput.value
            footerInput.value = ''
            footerInput.setAttribute('placeholder', resetTimer)
            timerAction()
        }
        else{
            footerInput.value = ''
        }
    }
})

// #region fullReset
footerBtn.addEventListener('mousedown', () => {
    fullReset = setTimeout(() => {
        fullResetFunc()
    }, 3000)
})
footerBtn.addEventListener('mouseup', () => {
    clearTimeout(fullReset)
})
footerBtn.addEventListener('mouseleave', () => {
    clearTimeout(fullReset)
})
footerBtn.addEventListener('touchstart', () => {
    fullReset = setTimeout(() => {
        fullResetFunc()
    }, 3000)
})
footerBtn.addEventListener('touchend', () => {
    clearTimeout(fullReset)
})
// #endregion

// #endregion

// #region postCode
loadProgress()
hideFP(isHideFP)
for(el of fpFI){
    if(isFastMode){
        el.checked = true
        addCont.style.display = 'none'
        addFI.style.display = 'flex'
        if(isWeightToggle){
            for(el of document.querySelectorAll('.addFI__table tr')){
                if(!el.classList.contains('first')){
                    el.classList.remove('hide')
                }
            }
        }
        else{
            for(el of document.querySelectorAll('.addFI__table tr')){
                if(!el.classList.contains('first')){
                    el.classList.add('hide')
                }
            }
        }
    }
}
if(isDarkMode){
    applyTheme(darkTheme)
}
for(el of fpDM){
    if(isDarkMode){
        el.checked = true
    }
}
// #endregion