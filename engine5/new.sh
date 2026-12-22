#!/bin/bash
# bash engine5/new.sh NNN  -> work/NNN ready (run everything else from inside it)
set -e; E=$(cd "$(dirname "$0")" && pwd); D=$E/../work/$1; mkdir -p $D/web/a $D/audio $D/img; cp -r $E/web/* $D/web/; cp $E/library/* $D/web/a/
cp $E/assets.sh $D/; cp $E/{gen.py,prep.py,split.py,assemble.py,render.mjs,finish.sh,still.sh,look.py} $D/; ln -sfn $E/node_modules $D/node_modules; ln -sfn $E/../qenv $D/qenv; ln -sfn $E/../imgenv $D/imgenv; ln -sfn $E/../tts $D/tts; ln -sfn $E/../qa $D/qa; echo $D
