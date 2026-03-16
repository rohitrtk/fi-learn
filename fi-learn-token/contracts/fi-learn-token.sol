// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract FiLearnToken is ERC20, Ownable {
  constructor(address owner)
    ERC20("FiLearn Token", "FILEARN")
    Ownable(owner) {}

  function mint(address to, uint256 amount) external onlyOwner {
    _mint(to, amount);
  }
}