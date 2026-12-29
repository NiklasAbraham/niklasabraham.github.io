#!/bin/bash
# E-OBS v33.0e, about 3.2 GB (KNMI / ECA&D, for non-commercial use)
mkdir -p ~/.cache/ski_article/eobs && cd ~/.cache/ski_article/eobs
B=https://knmi-ecad-assets-prd.s3.amazonaws.com/ensembles/data/Grid_0.1deg_reg_ensemble
for f in elev_ens_0.1deg_reg_v33.0e.nc tg_ens_mean_0.1deg_reg_2011-2025_v33.0e.nc rr_ens_mean_0.1deg_reg_2011-2025_v33.0e.nc tg_ens_mean_0.1deg_reg_1995-2010_v33.0e.nc rr_ens_mean_0.1deg_reg_1995-2010_v33.0e.nc; do curl -sfC - -O https://knmi-ecad-assets-prd.s3.amazonaws.com/ensembles/data/Grid_0.1deg_reg_ensemble/$f && echo ok $f || echo FAIL $f; done; echo ALL DONE
