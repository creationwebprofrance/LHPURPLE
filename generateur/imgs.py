from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
BLOB = {
 "gen-portrait": "/_blob/833e354c4874f44741ea226396b73b6e", "gen-volume": "/_blob/aba10944358ae668106815763a2ec04f",
 "gen-browlift": "/_blob/27f354026bad2ffe7d508b6d8e59592a", "gen-microshading": "/_blob/0a5026d3460386b300b23d1c9f245e4e",
 "gen-academie": "/_blob/b6eea9dd9853ff8245e78a638b290e8a", "gen-studio": "/_blob/cdf4bd2e0f8d8bd168ce9af72d7d852c",
 "gen-produits": "/_blob/cc6161646168807b9e32ece928b41122", "gen-wispy": "/_blob/709d1adc98f7a1876adf02e55d8ef7d2",
 "gen-cils-sombre": "/_blob/8ccadaa5c8aea2f3d4528b008d3455e7", "ig-studio-neon": "/_blob/b57c090e66c30fca760d19b853f542fc",
 "ig-laurence": "/_blob/661412f37b9c8863fc9a3613d3d61345", "ig-browlift-cils": "/_blob/f33700ac26c493bb6924227d1286f317",
 "ig-wispy-chadia": "/_blob/327bc51a58191811da1c5b5c7d3990a0", "ig-formations": "/_blob/33acb3807ff73e26a717ae66a9607b37",
 "ig-volume": "/_blob/743f5ac6e0db3bbb314cff37de9f3ddd", "ig-cover": "/_blob/c9e9bcb839aa8d0aff81002a5af6d956",
 "ig-logo": "/_blob/4f5f45ab9bbcc8da219c95071a5c7db9",
}
BLOB["lh-logo"] = "/_blob/431b862f11b5bc9df05b947916476da4"
SRC = dict(BLOB)
def use_local():
    for k in SRC: SRC[k] = (ROOT / "images" / (k + ".jpg")).as_uri()
    SRC["lh-logo"] = (ROOT / "logo" / "LH-PURPLE-logo-clair.png").as_uri()
def use_blob():
    SRC.update(BLOB)
