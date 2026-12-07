{
  description = "node develop environment";

  inputs = {
    nixpkgs.url = "github:nixos/nixpkgs?ref=nixos-unstable";
  };

  outputs = { self, nixpkgs }:
  let
    # 対応するシステム
    #   x86_64-linux   : Windows(WSL) / Linux (Intel・AMD)
    #   aarch64-linux  : Linux (ARM)
    #   x86_64-darwin  : Mac (Intel)
    #   aarch64-darwin : Mac (Apple Silicon)
    systems = [
      "x86_64-linux"
      "aarch64-linux"
      "x86_64-darwin"
      "aarch64-darwin"
    ];

    # systems のそれぞれについて f を呼び出し、
    # { x86_64-linux = ...; aarch64-darwin = ...; ... } の形にまとめる
    forAllSystems = f: nixpkgs.lib.genAttrs systems (system:
      f nixpkgs.legacyPackages.${system}
    );
  in {
    devShells = forAllSystems (pkgs: {
      default = pkgs.mkShell {
        packages = with pkgs; [
          nodejs_26
          pnpm
        ];
      };
    });
  };
}
