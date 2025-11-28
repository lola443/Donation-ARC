import Web3 from 'web3'

const web3 = new Web3(WEB3_PROVIDER_URL)
const web3metamask = window.arc ? new Web3(window.arc) : null

export {
  web3,
  web3metamask
}