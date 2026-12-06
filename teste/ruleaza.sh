# Rulează testele cărții: bash teste/ruleaza.sh (din folderul carte-logica)
python -X utf8 -c "s=open('dist/index.html',encoding='utf8').read(); open('teste/full.js','w',encoding='utf8').write(s.split('<script>')[1].split('</script>')[0])"
node teste/test-sim.js teste/full.js | head -1
node teste/test-gen.js teste/full.js
