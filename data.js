(function () {
  var L = function (fr, en) { return { fr: fr, en: en }; };
  var B = function (fr, en, a, b) { return { fr: fr, en: en, leaves: [a, b] }; };
  window.CORES = [
    { id: 'joy', val: 2, color: '#B97A0A', branches: [
      B('Optimiste', 'Optimistic', L('inspiré', 'inspired'), L('ouvert', 'open')),
      B('Intime', 'Intimate', L('espiègle', 'playful'), L('sensible', 'sensitive')),
      B('Paisible', 'Peaceful', L('aimant', 'loving'), L('serein', 'serene')),
      B('Fort', 'Powerful', L('courageux', 'courageous'), L('créatif', 'creative')),
      B('Accepté', 'Accepted', L('respecté', 'respected'), L('important', 'valued')),
      B('Fier', 'Proud', L('accompli', 'accomplished'), L('confiant', 'confident')),
      B('Intéressé', 'Interested', L('curieux', 'curious'), L('amusé', 'amused')),
      B('Heureux', 'Happy', L('extasié', 'ecstatic'), L('libéré', 'free'))
    ] },
    { id: 'sad', val: -1.5, color: '#3F63B5', branches: [
      B('Culpabilité', 'Guilty', L('fautif', 'remorseful'), L('honteux', 'ashamed')),
      B('Abandon', 'Abandoned', L('ignoré', 'ignored'), L('replié', 'withdrawn')),
      B('Désespoir', 'Despair', L('impuissant', 'powerless'), L('vulnérable', 'vulnerable')),
      B('Dépression', 'Depressed', L('inférieur', 'inferior'), L('vide', 'empty')),
      B('Solitude', 'Lonely', L('isolé', 'isolated'), L('seul', 'alone')),
      B('Ennui', 'Bored', L('amorphe', 'apathetic'), L('indifférent', 'indifferent'))
    ] },
    { id: 'fear', val: -1.5, color: '#4F5488', branches: [
      B('Apeuré', 'Scared', L('terrifié', 'terrified'), L('craintif', 'frightened')),
      B('Anxieux', 'Anxious', L('accablé', 'overwhelmed'), L('préoccupé', 'worried')),
      B('Insécure', 'Insecure', L('incapable', 'inadequate'), L('inférieur', 'inferior')),
      B('Soumis', 'Submissive', L('sans valeur', 'worthless'), L('insignifiant', 'insignificant')),
      B('Rejeté', 'Rejected', L('exclu', 'excluded'), L('persécuté', 'persecuted')),
      B('Docile', 'Meek', L('non respecté', 'disrespected'), L('ridiculisé', 'ridiculed')),
      B('Humilié', 'Humiliated', L('embarrassé', 'embarrassed'), L('lésé', 'wronged'))
    ] },
    { id: 'anger', val: -1, color: '#B8442F', branches: [
      B('Blessé', 'Hurt', L('embarrassé', 'embarrassed'), L('dévasté', 'devastated')),
      B('Menacé', 'Threatened', L('insécurisé', 'insecure'), L('jaloux', 'jealous')),
      B('Haineux', 'Hateful', L('amer', 'bitter'), L('rancunier', 'resentful')),
      B('En colère', 'Mad', L('furieux', 'furious'), L('enragé', 'enraged')),
      B('Agressif', 'Aggressive', L('provoqué', 'provoked'), L('hostile', 'hostile')),
      B('Frustré', 'Frustrated', L('agacé', 'annoyed'), L('irrité', 'irritated')),
      B('Distant', 'Distant', L('retiré', 'withdrawn'), L('méfiant', 'suspicious')),
      B('Critique', 'Critical', L('sceptique', 'skeptical'), L('sarcastique', 'sarcastic'))
    ] },
    { id: 'disgust', val: -1, color: '#66772A', branches: [
      B('Réprobation', 'Disapproval', L('jugeant', 'judgmental'), L('écœuré', 'loathing')),
      B('Déception', 'Disappointed', L('rebuté', 'repelled'), L('révolté', 'revolted')),
      B('Terrible', 'Awful', L('dégoûté', 'disgusted'), L('détestable', 'detestable')),
      B('Évitement', 'Avoidance', L('aversion', 'aversion'), L('hésitant', 'hesitant'))
    ] },
    { id: 'surprise', val: 0, color: '#9A4AA6', branches: [
      B('Excité', 'Excited', L('énergique', 'energetic'), L('avide', 'eager')),
      B('Étonné', 'Amazed', L('émerveillé', 'in awe'), L('abasourdi', 'astonished')),
      B('Confus', 'Confused', L('perplexe', 'perplexed'), L('désillusionné', 'disillusioned')),
      B('Surpris', 'Startled', L('consterné', 'dismayed'), L('choqué', 'shocked'))
    ] }
  ];
  window.BODY_STATES = ['energized', 'tired', 'pain', 'tense', 'hungry', 'restless', 'calm', 'sick'];
  window.PALETTE = ['#6C5FC7', '#C2566A', '#2F8F6B', '#B97A0A', '#8A5FB8', '#2E7FAE', '#66772A', '#B8603F'];
  window.THEMES = {
    lavande: { fr: 'Lavande', en: 'Lavender', bg: '#F6F4FB', surface: '#FFFFFF', soft: '#ECE8F5', ink: '#312B40', sub: '#5F5876', line: '#E4E0F0', accent: '#5B4FB8', tint: '#ECE8FB', on: '#FFFFFF', ok: '#2F8F6B', bad: '#B8442F' },
    sauge: { fr: 'Sauge', en: 'Sage', bg: '#F3F6F1', surface: '#FFFFFF', soft: '#E6ECE2', ink: '#263027', sub: '#566257', line: '#DCE4D8', accent: '#3C7A57', tint: '#E1EFE6', on: '#FFFFFF', ok: '#2F8F6B', bad: '#B8442F' },
    corail: { fr: 'Corail', en: 'Coral', bg: '#FBF5F3', surface: '#FFFFFF', soft: '#F3E7E3', ink: '#3A2A2A', sub: '#6E5A58', line: '#EEDFDA', accent: '#B4493F', tint: '#F8E4E0', on: '#FFFFFF', ok: '#2F8F6B', bad: '#B8442F' },
    nuit: { fr: 'Nuit', en: 'Night', bg: '#17151F', surface: '#221F2E', soft: '#2C2839', ink: '#F0EDF8', sub: '#B3ACC8', line: '#38334A', accent: '#A99EF0', tint: '#322C4E', on: '#17151F', ok: '#6FD0A8', bad: '#F0907C' }
  };
})();
