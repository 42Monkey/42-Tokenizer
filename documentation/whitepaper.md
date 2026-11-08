# Monkey42 (MKY) - Technical Whitepaper

## Smart Contract

The `Monkey42` (`MKY`) smart contract is an `ERC-20` token built using OpenZeppelin standards and Solidity `0.8.24`.

It features a custom governance layer with a multi-signature validation for all future token issuance.

- **Name :** `Monkey42`
- **Ticker :** `MKY`
- **Standard :** ERC-20 (OpenZeppelin)
- **Compiler Version :** Solidity `^0.8.24`
- **Initial Supply :** 42,000,000 MKY minted directly to the deployer upon initialization.

## Multisig

![](https://mermaid.ink/img/pako:eNqtkk-P2jAQxb-K69MiBRabQBKrQqLbHumhqvZQ5eK1B4hIPKn_rKCI714naUC7VW_1yeO8eT_neS5UoQYqqIOfAYyCz5XcW9mUhsQlg0cTmhewQ91K6ytVtdJ4stFNZRiRbtiRzT8k_C759LfkCY23UvlOtEVzhHPKb4elGRq-ogeCr2D_QJObQpDvBwvugLUmlSMOPPFIOMEdWRDZthZfZe1Gn6F7ul7f2-OBf_CYENlgMH7yHnhXfgOFVjvy3H1jH1_s43ozAgRh5JHwNxz-Pzi859z_cQv-A3ngHWwy0sbWN7wvJ1AhGvTcCalxX6l38qgfLhpDxCOYGF9QCpzbhbo-xzhdAE0TureVpsLbAAltwDayK-mlcyupP0ADJRVxa0GH01RLe5wqrNGWtDTX2B_f-QdiM1pYDPsDFbsYW6xCq6Ufh-4mAaPBPnVBUcEY7z2ouNATFcVilqdslaX5PF3l2TKhZypW-XyWFgVfZcssZ3x5TeivHjmfFTzN2arg8yxbLBnLEgq68mi3w9j303_9DQpT_EM?type=png)

- **Proposal :** an authorized admin calls `mint(address to, uint256 amount)` to suggest creating new tokens.
- **Approval :** another authorized admin calls the same function to agree with the requests.
- **State Tracking :** uses mapping lists `approvals` to track who voted, and flag `executed` to make sure actions only happens once.
- **Execution :** when the required number of approvals (`2 of 3`) is reached, tokens are minted in that same transaction

## Minting

![](https://mermaid.ink/img/pako:eNqVVO9P2zAQ_Vc8I02dlLIkDSQN0qaO8gFNoAnQJtbywbWd1iKxM9uhZVX_913s9Ads0kSlpnZ67_nuvTuvMVWM4xwXpVrSBdEW3Y2nEsHn1sKuN3E_ObrmS3QlpEU3_FfDjX34gPr9T-h8wenj-tIgYdGlFFaQEo15Xarnikv7eeOp_NPFAgrdc-PAPrBlnZwraaxuqFUaCVgSactnRDUnFoKTOAjDsP2iq6_3D55uj3ZkF5L5N73JnXrk0iADGSCrukCu0ZKUJYfMp_JVQtcK9b4pY_v71H15I1YJ-V1ZPnErNEIUOAyqhKMOEKlUI22X0S7aYW84VZq1lVlNqEXa7Q16agPeI9oebhCpa62eQDV6QOSfnsBx3S00NwtVsvUNJ4BkKEajDmleqrwL3RYWfYx9MT-IcH4qDXgopoKzhZwHoAsYJ-eoAPF9nV9akf5ia33rxVu6ixWnDSizD6m4fYdGjVV97v_zQgF1V1cHcfDbhlJuTG_Sdpb1jgljGsgNPAOxRC3Ah71btCTGjHkBqfs-K0RZ5kcRj4eDWQDdAxz50SCbsSLrtv2lYHaRx_UqoKpUOj8qsoIU9OwVo7Pkn3TFbFbEyRvpjC-tYwxPE36YYMIGw-EbGWsumXPIMaZFxCK2zzFLozT6P-MB58HwBLvB2Qp7ePi-pwPfjsHe7la1F7GdpcHW5k6HFzFtE27LOcMBnmvBcA6jzwNccV2RdovXLWSK7YJXfIpzWELPNqs-I_qx7-qa4qncAL4m8qdS1ZZCq2a-wHkBYwG7pmZwf4wFmWtS7d5qOJ3r83becB6fpI4E52u8wnmSHQ-jOM3C9BQ0zdKTAD_jfDA4jqIsyZJkmIZpOIg2Af7tTg2Ph4PTMI5PszQZAirKAsyZgBm78vequ143fwA1c8b6?type=png)

- **Initial Deployment :** 42,000,000 MKY are created right away in the constructor and sent to the deployer.
- **Post-Deployment :** any new tokens can only be created by going through the multi-sig process.

## Security

- **Admin :** using `onlyAdmin` modifier so only registered addresses can call sensitive functions (`mint()`)
- **Zero Address :** the constructor loops through incoming admin addresses and check that none of them are set to `0x00...0`.
- **keccak256 :** is a hash function, converts data of any size to a permanent 256-bit unique ID. Preventing tampering and reuse.
- **Duplicate :** checks during initialization to ensure no admin address is added twice to the multisig.
- **Threshold :** number of required approval count (`3`).

## Deployment

- **Local :** deploys the contract to a temp local Hardhat network for testing and debugging.
- **Network :** deploys the contract live to the Sepolia testnet to validate real-world blockchain validation.
- **Remote :**  queries the live Sepolia contract state to check token details, balances and configuration.

## Links

- [OpenZeppelin Docs - ERC-20](https://docs.openzeppelin.com/contracts/5.x/erc20)
- [Hardhat Docs](https://hardhat.org/docs/getting-started)
- [Sepolia Etherscan](https://sepolia.etherscan.io/)
- [Sepolia PoW Faucet](https://sepolia-faucet.pk910.de/#/)
- [Google Cloud Web3 Faucet](https://cloud.google.com/application/web3/faucet/ethereum/sepolia)
