import { DeployFunction } from "hardhat-deploy/types";
import { HardhatRuntimeEnvironment } from "hardhat/types";

const func: DeployFunction = async function (hre: HardhatRuntimeEnvironment) {
  const { deployer } = await hre.getNamedAccounts();
  const { deploy } = hre.deployments;

  const deployedEnergyVault = await deploy("EnergyVaultCore", {
    from: deployer,
    log: true,
  });

  console.log(`EnergyVaultCore contract: `, deployedEnergyVault.address);
};
export default func;
func.id = "deploy_energyVault"; // id required to prevent reexecution
func.tags = ["EnergyVaultCore"];

