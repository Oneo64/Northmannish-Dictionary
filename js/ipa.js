const ipa_dict = {
	"a": "ɑ",
	"e": "ɛ",
	"i": "ɪ",
	"o": "o",
	"u": "ʉ",
	"y": "ʏ",

	"á": "ɑuː",
	"í": "iː",
	"ó": "ouː",
	"ú": "uː",
	"ý": "yː",

	"íu": "iːjʉ",

	"æ": "æː",
	"ø": "œː",
	"œ": "ɤiː",

	"æi": "æːjɪ",

	"ei": "eiː",
	"ey": "eyː",

	"einn": "einː",
	"ein-": "ein",
	"eirr": "eirː",
	"eyrr": "eyrː",
	"œnn": "ɤinː",

	"b": "b",
	"bb": "b",
	"d": "d",
	"dd": "d",
	"f": "f",
	"ff": "fː",
	"g-": "g",
	"g": "ɣ",
	"gg": "g",
	"ggj": "cː",
	"ggja": "cːa",
	"gj": "c",
	"gja": "ca",
	"gl": "kl",
	"gn": "kn",
	"gs": "ks",
	"gl-": "gl",
	"gn-": "gn",
	"-gl": "kl̥",
	"-gn": "kn̥",
	"h": "h",
	"j": "j",
	"ja": "ja",
	"hj": "ȷ̊",
	"hja": "ȷ̊a",
	"k": "k",
	"kk": "hk",
	"kv": "kʋ",
	"l": "l",
	"hl": "l̥",
	"ll": "tl̥",
	"m": "m",
	"mm": "mː",
	"mk": "m̥k",
	"mp": "m̥p",
	"mt": "m̥t",
	"n": "n",
	"nn": "nː",
	"nk": "n̥k",
	"np": "n̥p",
	"nt": "n̥t",
	"hn": "n̥",
	"hv": "kʋ",
	"p": "p",
	"pp": "hp",
	"pl": "pl",
	"pn": "pn",
	"-pl": "pl̥",
	"-pn": "pn̥",
	"r": "r",
	"rr": "rː",
	"hr": "r̥",
	"rk": "r̥k",
	"rp": "r̥p",
	"rt": "r̥t",
	"s": "s",
	"ss": "ʃː",
	"t": "t",
	"tt": "ht",
	"-tn": "tn̥",
	"tns": "tn̥s",
	"v": "ʋ",
	"v-": "v",
	"x": "ks",
	"z": "t͡s",
	"þ": "θ",
	"ð": "ð",

	"k-": "kʰ",
	"p-": "pʰ",
	"t-": "tʰ",

	"-lg": "lk",
	"-rg": "rk",

	"-lg-": "lg",
	"-rg-": "rg",
	"-ðg-": "ðg",

	"ang": "ɑuŋg",
	"jang": "jauŋg",
	"eng": "eiŋg",
	"ing": "iŋg",
	"ung": "uŋg",
	"yng": "yŋg",
	"øng": "œŋg",
	"æng": "æŋk",
	"-ang": "ɑuŋk",
	"-eng": "eiŋk",
	"-ing": "iŋk",
	"-ung": "uŋk",
	"-yng": "yŋk",
	"-øng": "œŋk",
	"-æng": "æŋk",

	"-ingl": "iŋkl̥",

	"engj": "eiŋc",
	"ingj": "iŋc",
	"yngj": "yŋc",

	"-i": "ɪ",
	"þr-": "θr",
	"ðsl": "ðsl",

	"-r": "r",
	"r_ending": "r̩",
};

const ipa_dict_regional = {
	"a": "a",
	"o": "ɔ",
	"æ": "aiː",
	"œ": "ɑiː",

	"u": "ʊ",
	"íu": "iːjʊ",
	"æi": "aiːje",

	"ey": "ʌɪː",
	"eirr": "eiʀː",
	"eyrr": "ʌɪʀː",
	"œnn": "ɑinː",

	"ð": "d",
	"hv": "kf",
	"kv": "kf",
	"ll": "lː",
	"r": "ʀ",
	"rr": "ʀː",
	"hr": "ʀ̥",
	"rk": "ʀ̥k",
	"rp": "ʀ̥p",
	"rt": "ʀ̥t",

	"-rg": "ʀk",
	"-rg-": "ʀg",

	"-gl": "kɨl",
	"-gn": "kɨn",
	"-pl": "pɨl",
	"-pn": "pɨn",

	"ang": "aŋg",
	"jang": "jaŋg",
	"-ang": "aŋk",
	"eng": "ɛŋg",
	"-eng": "ɛŋk",
	"æng": "aiŋg",
	"-æng": "aiŋk",

	"engj": "ɛŋc",

	"-i": "e",
	"þr-": "ðʀ",
	"ðsl": "θsl",

	"-r": "ʀ",
	"r_ending": "ʀ̩",
};

const special_ipa_constructions = {
	einn: "einnː",
	einhverr: ["ˈeinkʋɛrː", "ˈeinkʋɛʀː"],
	"einhverjir þeir": ["ˈeinkʋɛrjɪr θeiːr", "ˈeinkʋɛʀjɪʀ θeiːʀ"],
	halló: "ˈhalouː",
	œi: ["ˈɤiːjɪ", "ˈɑiːjɪ"],
	hœi: ["ˈhɤiːjɪ", "ˈhɑiːjɪ"],

	"suðr-œnn": ["ˈsuːðrɤinː", "ˈsuːdʀɑinː"],
	"eystr-œnn": ["ˈeystrɤinː", "ˈʌɪːstʀɑinː"],
	"vestr-œnn": ["ˈvɛstrɤinː", "ˈvɛstʀɑinː"]
};

function check_vowels(section) {
	var vowels = "aáeiíoóuúyýæøœ";

	if (section.length == 1) {
		return vowels.includes(section.charAt(0));
	} else {
		return vowels.includes(section.charAt(0)) || vowels.includes(section.charAt(1));
	}
}

function get_section_ipa(section, regional) {
	if (regional && section in ipa_dict_regional) {
		return ipa_dict_regional[section];
	} else {
		return ipa_dict[section];
	}
}

function construct_ipa(word, regional) {
	var word2 = word.toLowerCase();
	var pronunciation = "";
	var counted_vowels = 0;

	var vowels = "aáeiíoóuúyýæøœ";

	if (word2 in special_ipa_constructions) {
		if (special_ipa_constructions[word2].constructor === Array) {
			if (regional) {
				return special_ipa_constructions[word2][1];
			} else {
				return special_ipa_constructions[word2][0];
			}
		} else {
			return special_ipa_constructions[word2];
		}
	}

	for (var i = 0; i < word2.length; i++) {
		for (var k = word2.length; k > i; k--) {
			var section = word2.substring(i, k);

			if (section.includes("-")) continue;
			if (section.includes(" ")) {
				if (section == " ") pronunciation += " ";

				continue;
			}

			var isBack = i == 0 || word2.charAt(i - 1) == "-" || word2.charAt(i - 1) == " ";
			var isFront = k == word2.length || word2.charAt(i + 1) == "-" || word2.charAt(i + 1) == " ";

			if (!isBack && !isFront && "-" + section + "-" in ipa_dict) {
				pronunciation += get_section_ipa("-" + section + "-", regional);
				i += section.length - 1;

				if (check_vowels(section)) counted_vowels += 1;

				break;
			}

			if (isBack && section + "-" in ipa_dict) {
				pronunciation += get_section_ipa(section + "-", regional);
				i += section.length - 1;

				if (check_vowels(section)) counted_vowels += 1;

				break;
			}

			if (isFront && "-" + section in ipa_dict) {
				if (section == "r" && !vowels.includes(word2.charAt(i - 1))) {
					pronunciation += get_section_ipa("r_ending", regional);
				} else {
					pronunciation += get_section_ipa("-" + section, regional);
				}
				
				i += section.length - 1;

				if (check_vowels(section)) counted_vowels += 1;

				break;
			}

			if (section in ipa_dict) {
				pronunciation += get_section_ipa(section, regional);
				i += section.length - 1;

				if (check_vowels(section)) counted_vowels += 1;

				break;
			}
		}
	}

	if (pronunciation.endsWith("r̩") || pronunciation.endsWith("ʀ̩")) counted_vowels++;

	if (counted_vowels >= 2) pronunciation = "ˈ" + pronunciation;

	return pronunciation;
}
