try {
    load("nashorn:mozilla_compat.js");
} catch (e) {}
importPackage(org.mdmi.core.engine.javascript);

function mapADToAddress(source, target) {


		var streetAddresses = source.getXValue('streetAddressLine').getValues();

		for (var i = 0; i < streetAddresses.length; i++) {
			target.getXValue('streetAddressLine').addValue2(streetAddresses[i]);

		}


    target.setValue('city', source.getValue('city'));
    target.setValue('country', source.getValue('country'));
    target.setValue('state', source.getValue('state'));
    target.setValue('county', source.getValue('county'));
    target.setValue('postalCode', source.getValue('postalCode'));

    if (source.getValue('use') != null) {
        var u = source.getValue('use');
        if (u == 'BAD' || u == 'OLD') {
            target.setValue('use', 'old');
        }
        if (u == 'H' || u == 'HP' || u == 'HV') {
            target.setValue('use', 'home');
        }
        if (u == 'TMP') {
            target.setValue('use', 'temp');
        }
        if (u == 'WP' || u == 'DIR' || u == 'PUB') {
            target.setValue('use', 'work');
        }
    }

    var t = source.getValue('useablePeriod');
    if (t != null) {
        if (t.getValue('high') != null) {
            target.setValue('PeriodEnd', org.mdmi.core.engine.javascript.Utils.FormatDate("yyyyMMddHHmmssZ", "yyyy-MM-dd'T'hh:mm:ss+zzzz", t.getValue('high').getValue('value')));
        }
        if (t.getValue('low') != null) {
            target.setValue('PeriodStart', org.mdmi.core.engine.javascript.Utils.FormatDate("yyyyMMddHHmmssZ", "yyyy-MM-dd'T'hh:mm:ss+zzzz", t.getValue('low').getValue('value')));
        }
    }
}

function mapAddressToAD(source, target) {
    if (source.getValue('city')) {
        target.setValue('city', source.getValue('city'));
    }
    if (source.getValue('country')) {
        target.setValue('country', source.getValue('country'));
    }
    if (source.getValue('state')) {
        target.setValue('state', source.getValue('state'));
    }
    if (source.getValue('county')) {
        target.setValue('county', source.getValue('county'));
    }
    if (source.getValue('postalCode')) {
        target.setValue('postalCode', source.getValue('postalCode'));
    }
    if (source.getValue('streetAddressLine')) {
        target.setValue('streetAddressLine', source.getValue('streetAddressLine'));
    }
    if (source.getValue('use') != null) {
        var u = source.getValue('use');
        if (u == 'home') {
            target.setValueSafely('use', 'H');
        }
        if (u == 'work') {
            target.setValueSafely('use', 'WP');
        }
        if (u == 'temp') {
            target.setValueSafely('use', 'TMP');
        }
        if (u == 'old') {
            target.setValueSafely('use', 'BAD');
        }
        if (u == 'billing') {
            target.setValueSafely('use', 'PST');
        }
    }

    if (source.getValue('PeriodStart') != null) {
        target.setValueSafely('useablePeriod.low.value', org.mdmi.core.engine.javascript.Utils.FormatDate("yyyy-MM-dd'T'hh:mm:ss+zzzz", "yyyyMMddHHmmssZ", source.getValue('PeriodStart')));
    }

    if (source.getValue('PeriodEnd') != null) {
        target.setValueSafely('useablePeriod.high.value', org.mdmi.core.engine.javascript.Utils.FormatDate("yyyy-MM-dd'T'hh:mm:ss+zzzz", "yyyyMMddHHmmssZ", source.getValue('PeriodEnd')));
    }
}

function mapCDToCodedElement(source, target) {

    if (source.getValue('code') != null) {
        target.setValue('code', source.getValue('code'));
    }

    if (source.getValue('codeSystem') != null) {
        target.setValue('codeSystem', source.getValue('codeSystem'));
    }

    if (source.getValue('codeSystemName') != null) {
        target.setValue('codeSystemName', source.getValue('codeSystemName'));
    }

    if (source.getValue('displayName') != null) {
        target.setValue('displayName', source.getValue('displayName'));
        target.setValue('originalText', source.getValue('displayName'));
    }

    if (source.getValue('originalText') != null) {
        target.setValue('originalText', source.getValue('originalText'));
    }


    var translations = source.getXValue('translation');

    for (var i = 0; i < translations.getValues().size(); i++) {

        var s = translations.getValues().get(i);
        var t = target.addValueSafely('translation');

        if (s.getValue('code') != null) {
            t.setValue('code', s.getValue('code'));
        }

        if (s.getValue('codeSystem') != null) {
            t.setValue('codeSystem', s.getValue('codeSystem'));
        }

        if (s.getValue('codeSystemName') != null) {
            t.setValue('codeSystemName', s.getValue('codeSystemName'));
        }

        if (s.getValue('displayName') != null) {
            t.setValue('displayName', s.getValue('displayName'));
        }
        if (s.getValue('originalText') != null) {
            t.setValue('originalText', s.getValue('originalText'));
        }
    }

}

function mapCodedElementToCD(source, target) {
    if (source.getValue('code') != null) {
        target.setValue('code', source.getValue('code'));
    }
    if (source.getValue('codeSystem') != null) {
        target.setValue('codeSystem', source.getValue('codeSystem'));
    }
    if (source.getValue('codeSystemName') != null) {
        target.setValue('codeSystemName', source.getValue('codeSystemName'));
    }
    if (source.getValue('displayName') != null) {
        target.setValue('displayName', source.getValue('displayName'));
    }
    if (source.getValue('originalText') != null) {
        target.setValue('originalText', source.getValue('originalText'));
    }

    var translations = source.getXValue('translation');
    if (translations != null) {
        for (var i = 0; i < translations.getValues().size(); i++) {
            var s = translations.getValues().get(i);
            var t = target.addValueSafely('translation');

            if (s.getValue('code') != null) {
                t.setValue('code', s.getValueByName('code'));
            }
            if (s.getValue('codeSystem') != null) {
                t.setValue('codeSystem', s.getValueByName('codeSystem'));
            }
            if (s.getValue('codeSystemName') != null) {
                t.setValue('codeSystemName', s.getValueByName('codeSystemName'));
            }
            if (s.getValue('displayName') != null) {
                t.setValue('displayName', s.getValueByName('displayName'));
            }
            if (s.getValue('originalText') != null) {
                t.setValue('originalText', s.getValueByName('originalText'));
            }
        }
    }
}

function mapIIToInstanceIdentifier(source, target) {

    if (source.getValue('extension') != null) {
        target.setValue('extension', source.getValue('extension'));
    } else {
        if (source.getValue('root') != null) {
            target.setValue('extension', source.getValue('root'));
        }
        target.setValue('root', "urn:ietf:rfc:3986");
    }

    if (source.getValue('root') != null) {
        target.setValue('root', source.getValue('root'));
    }
    if (source.getValue('assigningAuthorityName') != null) {
        target.setValue('assigningAuthorityName', source.getValue('assigningAuthorityName'));
    }
    if (source.getValue('displayable') != null) {
        target.setValue('displayable', source.getValue('displayable'));
    }
}

function mapIIToResourceInstanceIdentifier(source, target, res) {
    if (source.getValue('root') != null && source.getValue('extension') != null) {
        var st = res + source.getValue('root') + "::" + source.getValue('extension');
        target.setValue('root', st);
    } else {
        if (source.getValue('extension') != null) {
            var st = res + source.getValue('extension');
            target.setValue('root', st);
        }
        if (source.getValue('root') != null) {
            var st = res + source.getValue('root');
            target.setValue('root', st);
        }
    }
    if (source.getValue('assigningAuthorityName') != null) {
        target.setValue('assigningAuthorityName', source.getValue('assigningAuthorityName'));
    }
    if (source.getValue('displayable') != null) {
        target.setValue('displayable', source.getValue('displayable'));
    }
}

function mapIIToConditionInstanceIdentifier(source, target) {
    var res = "Condition/";
    mapIIToResourceInstanceIdentifier(source, target, res);
}

function mapIIToDeviceInstanceIdentifier(source, target) {
    var res = "Device/";
    mapIIToResourceInstanceIdentifier(source, target, res);
}

function mapIIToPractitionerInstanceIdentifier(source, target) {
    var res = "Practitioner/";
    mapIIToResourceInstanceIdentifier(source, target, res);
}

function mapIIToOrganizationInstanceIdentifier(source, target) {
    var res = "Organization/";
    mapIIToResourceInstanceIdentifier(source, target, res);
}

function mapIIToAllergyInstanceIdentifier(source, target) {
    var res = "AllergyIntolerance/";
    mapIIToResourceInstanceIdentifier(source, target, res);
}

function mapInstanceIdentifierToII(source, target) {
    if (source.getValue('root') != null) {
        target.setValue('root', source.getValue('root'));
    }
    if (source.getValue('extension') != null) {
        target.setValue('extension', source.getValue('extension'));
    }
    if (source.getValue('assigningAuthorityName') != null) {
        target.setValue('assigningAuthorityName', source.getValue('assigningAuthorityName'));
    }
    if (source.getValue('displayable') != null) {
        target.setValue('displayable', source.getValue('displayable'));
    }
}

function mapTELToTelecom(source, target) {
    var u = source.getValue('use');
    if (source.getValue('use') != null) {
        if (u == 'AS' || u == 'DIR' || u == 'PUB' || u == 'WP') {
            target.setValue('use', 'work');
        } else if (u == 'BAD') {
            target.setValue('use', 'old');
        } else if (u == 'H' || u == 'HP' || u == 'HV') {
            target.setValue('use', 'home');
        } else if (u == 'MC' || u == 'PG') {
            target.setValue('use', 'mobile');
        } else if (u == 'TMP') {
            target.setValue('use', 'temp');
        }
    }
    if (source.getValue('value') != null) {
        var a = source.getValue('value');
        if (a.startsWith('tel')) {
            if (u == "PG") {
                target.setValue('system', 'pager');
            } else {
                target.setValue('system', 'phone');
            }
        } else if (a.startsWith('mail')) {
            target.setValue('system', 'email');
        } else if (a.startsWith('fax')) {
            target.setValue('system', 'fax');
        } else if (a.startsWith('http')) {
            target.setValue('system', 'url');
        } else if (a.startsWith('x-text')) {
            target.setValue('system', 'fax');
        } else {
            target.setValue('system', 'phone');
        }
        var b = a.split(":");
        target.setValue('value', b.slice(-1)[0]);
    }

    var t = source.getValue('useablePeriod');
    if (t != null) {
        if (t.getValue('high') != null) {
            target.setValue('PeriodEnd', org.mdmi.core.engine.javascript.Utils.FormatDate("yyyyMMddHHmmssZ", "yyyy-MM-dd'T'hh:mm:ss+zzzz", t.getValue('high').getValue('value')));
        }
        if (t.getValue('low') != null) {
            target.setValue('PeriodStart', org.mdmi.core.engine.javascript.Utils.FormatDate("yyyyMMddHHmmssZ", "yyyy-MM-dd'T'hh:mm:ss+zzzz", t.getValue('low').getValue('value')));
        }
    }

}

function mapTelecomToTEL(source, target) {

    if (source.getValue('use') != null) {
        var u = source.getValue('use');
        if (u == 'home') {
            target.setValue('use', 'HP');
        } else if (u == 'work') {
            target.setValue('use', 'WP');
        } else if (u == 'temp') {
            target.setValue('use', 'TMP');
        } else if (u == 'old') {
            target.setValue('use', 'BAD');
        } else if (u == 'mobile') {
            target.setValue('use', 'MC');
        }
    }
    if (source.getValue('value') != null) {
        var a = source.getValue('value');
        var regExp = /[a-zA-Z]/g;
        var b;

        if (regExp.test(a)) {
            b = "mailto:" + a;
        } else {
            var b = "tel:" + a;
        }
        target.setValue('value', b);
    }

    if (source.getValue('PeriodStart') != null) {
        target.setValueSafely('useablePeriod.low.value', org.mdmi.core.engine.javascript.Utils.FormatDate("yyyy-MM-dd'T'hh:mm:ss+zzzz", "yyyyMMddHHmmssZ", source.getValue('PeriodStart')));
    }

    if (source.getValue('PeriodEnd') != null) {
        target.setValueSafely('useablePeriod.high.value', org.mdmi.core.engine.javascript.Utils.FormatDate("yyyy-MM-dd'T'hh:mm:ss+zzzz", "yyyyMMddHHmmssZ", source.getValue('PeriodEnd')));
    }

}

function mapCEToCodedElement(source, target) {
    if (source.getValue('code') != null) {
        target.setValue('code', source.getValue('code'));
    }


    if (source.getValue('codeSystem') != null) {
        target.setValue('codeSystem', source.getValue('codeSystem'));
    }


    if (source.getValue('codeSystemName') != null) {
        target.setValue('codeSystemName', source.getValue('codeSystemName'));
    }


    if (source.getValue('displayName') != null) {
        target.setValue('displayName', source.getValue('displayName'));
        target.setValue('originalText', source.getValue('displayName'));
    }


    if (source.getValue('originalText') != null) {
        target.setValue('originalText', source.getValue('originalText'));
    }

    var translations = source.getXValue('translation');

    for (var i = 0; i < translations.getValues().size(); i++) {

        var s = translations.getValues().get(i);
        var t = target.addValueSafely('translation');

        if (s.getValue('code') != null) {
            t.setValue('code', s.getValue('code'));
        }

        if (s.getValue('codeSystem') != null) {
            t.setValue('codeSystem', s.getValue('codeSystem'));
        }

        if (s.getValue('codeSystemName') != null) {
            t.setValue('codeSystemName', s.getValue('codeSystemName'));
        }

        if (s.getValue('displayName') != null) {
            t.setValue('displayName', s.getValue('displayName'));
        }
        if (s.getValue('originalText') != null) {
            t.setValue('originalText', s.getValue('originalText'));
        }
    }

}

function mapPatientAdministrationGenderCodeToCodedElement(source, target) {
    switch (source.getValue('code')) {
        case 'F':
            target.setValue('code', 'female');
            target.setValue('displayName', 'Female');
            target.setValue('codeSystem', 'http://hl7.org/fhir/ValueSet/administrative-gender');
            target.setValue('codeSystemName', 'AdministrativeGender');
            break;
        case 'M':
            target.setValue('code', 'male');
            target.setValue('displayName', 'Male');
            target.setValue('codeSystem', 'http://hl7.org/fhir/ValueSet/administrative-gender');
            target.setValue('codeSystemName', 'AdministrativeGender');
            break;
        case 'UN':
            target.setValue('code', 'unknown');
            target.setValue('displayName', 'Unknown');
            target.setValue('codeSystem', 'http://hl7.org/fhir/ValueSet/administrative-gender');
            target.setValue('codeSystemName', 'AdministrativeGender');
            break;
        default:
            mapCEToCodedElement(source, target);
    }
}

function mapCodedElementToCE(source, target) {
    if (source.getValue('code') != null) {
        target.setValue('code', source.getValue('code'));
    }
    if (source.getValue('codeSystem') != null) {
        target.setValue('codeSystem', source.getValue('codeSystem'));
    }
    if (source.getValue('codeSystemName') != null) {
        target.setValue('codeSystemName', source.getValue('codeSystemName'));
    }
    if (source.getValue('displayName') != null) {
        target.setValue('displayName', source.getValue('displayName'));
    }
    if (source.getValue('originalText') != null) {
        target.setValue('originalText', source.getValue('originalText'));
    }
}

function mapIVL_TSToDateTime(source, target) {
    target.setValue(org.mdmi.core.engine.javascript.Utils.FormatDate("yyyyMMddHHmmssZ", "yyyy-MM-dd'T'hh:mm:ss", source.getValue('value')));
}


function mapDateTimeToIVL_TS(source, target) {
    target.setValue('value', source.getValue());
}

function mapCSToCodedElement(source, target) {

    if (source.getValue('code') != null) {
        target.setValue('code', source.getValue('code'));
    }

    if (source.getValue('codeSystem') != null) {
        target.setValue('codeSystem', source.getValue('codeSystem'));
    }

    if (source.getValue('codeSystemName') != null) {
        target.setValue('codeSystemName', source.getValue('codeSystemName'));
    }

    if (source.getValue('displayName') != null) {
        target.setValue('displayName', source.getValue('displayName'));
        target.setValue('originalText', source.getValue('displayName'));
    }

    if (source.getValue('originalText') != null) {
        target.setValue('originalText', source.getValue('originalText'));
    }

}


function mapCSToLanguageCodedElement(source, target) {

    if (source.getValue('code') != null) {
        target.setValue('code', source.getValue('code'));
    }

    if (source.getValue('codeSystem') != null) {
        target.setValue('codeSystem', source.getValue('codeSystem'));
    } else {
        target.setValue('codeSystem', 'urn:ietf:bcp:47');
    }

    if (source.getValue('codeSystemName') != null) {
        target.setValue('codeSystemName', source.getValue('codeSystemName'));
    }

    if (source.getValue('displayName') != null) {
        target.setValue('displayName', source.getValue('displayName'));
        target.setValue('originalText', source.getValue('displayName'));
    }

    if (source.getValue('originalText') != null) {
        target.setValue('originalText', source.getValue('originalText'));
    }

}

function mapCodedElementToCS(source, target) {
    if (source.getValue('code') != null) {
        target.setValue('code', source.getValue('code'));
    }
    if (source.getValue('codeSystem') != null) {
        target.setValue('codeSystem', source.getValue('codeSystem'));
    }
    if (source.getValue('codeSystemName') != null) {
        target.setValue('codeSystemName', source.getValue('codeSystemName'));
    }
    if (source.getValue('displayName') != null) {
        target.setValue('displayName', source.getValue('displayName'));
    }
    if (source.getValue('originalText') != null) {
        target.setValue('originalText', source.getValue('originalText'));
    }
}

function mapPNToPersonName(source, target) {

    if (source.getValue('mixed') != null) {
        mapStringToPersonName(source.getValue('mixed'), target);
    }

    var prefixSource = source.getXValue('prefix');
    var prefixTarget = target.getXValue('prefix');

    for (var prefixCtr = 0; prefixCtr < prefixSource.getValues().size(); prefixCtr++) {
        prefixTarget.addValue(prefixSource.getValue(prefixCtr));
    }

    var givenSource = source.getXValue('given');
    var givenTarget = target.getXValue('given');

    for (var givenCtr = 0; givenCtr < givenSource.getValues().size(); givenCtr++) {
        givenTarget.addValue(givenSource.getValue(givenCtr));
    }

    var familySource = source.getXValue('family');
    var familyTarget = target.getXValue('family');

    for (var familyCtr = 0; familyCtr < familySource.getValues().size(); familyCtr++) {
        familyTarget.addValue(familySource.getValue(familyCtr));
    }

    var suffixSource = source.getXValue('suffix');
    var suffixTarget = target.getXValue('suffix');

    for (var suffixCtr = 0; suffixCtr < suffixSource.getValues().size(); suffixCtr++) {
        suffixTarget.addValue(suffixSource.getValue(suffixCtr));
    }

    if (source.getValue('use') != null) {
        var val = source.getValue('use');
        if (val == 'A' || val == 'P') {
            target.setValue('use', 'nickname');
        }
        if (val == 'C') {
            target.setValue('use', 'official');
        }
        if (val == 'L') {
            target.setValue('use', 'usual');
        }
    }

    var t = source.getValue('validTime');
    if (t != null) {
        if (t.getValue('high') != null) {
            target.setValue('PeriodEnd', org.mdmi.core.engine.javascript.Utils.FormatDate("yyyyMMddHHmmssZ", "yyyy-MM-dd'T'hh:mm:ss+zzzz", t.getValue('high').getValue('value')));
        }
        if (t.getValue('low') != null) {
            target.setValue('PeriodStart', org.mdmi.core.engine.javascript.Utils.FormatDate("yyyyMMddHHmmssZ", "yyyy-MM-dd'T'hh:mm:ss+zzzz", t.getValue('low').getValue('value')));
        }
    }

}

function mapPersonNameToPN(source, target) {


    //	if (source.getValue('use').startsWith('official')) {
    //		target.setValue('use', 'L');
    //	} else if (source.getValue('use').startsWith('nickname')) {
    //		target.setValue('use', 'A');
    //	}

    var prefixSource = source.getXValue('prefix');
    var prefixTarget = target.getXValue('prefix');

    for (var i = 0; i < prefixSource.getValues().size(); i++) {
        prefixTarget.addValue(prefixSource.getValue(i));
    }

    var givenSource = source.getXValue('given');
    var givenTarget = target.getXValue('given');

    for (var i = 0; i < givenSource.getValues().size(); i++) {
        givenTarget.addValue(givenSource.getValue(i));
    }

    var familySource = source.getXValue('family');
    var familyTarget = target.getXValue('family');

    for (var i = 0; i < familySource.getValues().size(); i++) {
        familyTarget.addValue(familySource.getValue(i));
    }

    if (source.getValue('use') != null) {
        var val = source.getValue('use');
        if (val == 'usual' || val == 'official') {
            target.setValue('use', 'L');
        }
        if (val == 'nickname' || val == 'anonymous') {
            target.setValue('use', 'P');
        }
    }

    if (source.getValue('PeriodStart') != null) {
        target.setValueSafely('validTime.low.value', org.mdmi.core.engine.javascript.Utils.FormatDate("yyyy-MM-dd'T'hh:mm:ss+zzzz", "yyyyMMddHHmmssZ", source.getValue('PeriodStart')));
    }

    if (source.getValue('PeriodEnd') != null) {
        target.setValueSafely('validTime.high.value', org.mdmi.core.engine.javascript.Utils.FormatDate("yyyy-MM-dd'T'hh:mm:ss+zzzz", "yyyyMMddHHmmssZ", source.getValue('PeriodEnd')));
    }
}

function mapPNToString(source, target) {

    var name = "";
    var prefixSource = source.getXValue('prefix');

    for (var prefixCtr = 0; prefixCtr < prefixSource.getValues().size(); prefixCtr++) {
        name = name + " " + prefixSource.getValue(prefixCtr);
    }

    var givenSource = source.getXValue('given');

    for (var givenCtr = 0; givenCtr < givenSource.getValues().size(); givenCtr++) {
        name = name + " " + givenSource.getValue(givenCtr);
    }

    var familySource = source.getXValue('family');

    for (var familyCtr = 0; familyCtr < familySource.getValues().size(); familyCtr++) {
        name = name + " " + familySource.getValue(familyCtr);
    }

    target.setValue(name);
}

function mapStringToPN(source, target) {
    target.setValue('mixed', source.getValue());

}


function mapONToPersonName(source, target) {

    if (source.getValue('mixed') != null) {
        var familyTarget = target.getXValue('family');
        familyTarget.addValue(source.getValue('mixed'));
    }
}

function mapPersonNameToON(source, target) {


    var familySource = source.getXValue('family');
    var familyTarget = target.getXValue('mixed');

    for (var pnctr = 0; pnctr < familySource.getValues().size(); pnctr++) {
        familyTarget.addValue(familySource.getValue(pnctr));
    }


}

function mapONToString(source, target) {
    target = source.getValue('mixed');
}

function mapStringToON(source, target) {
    target.setValue('mixed', source);
}

function mapTSToDateTime(source, target) {
    var date = source.getValue('value');
    if (date.indexOf("+") > -1 || date.indexOf("-") > -1) {
        var datex = date.split('+');
        datex = datex[0].split('-');

        if (datex[0].length < 14) {
            date = datex[0] + "00" + date.substr(date.length - 5);
        }
        target.setValue(org.mdmi.core.engine.javascript.Utils.FormatDate("yyyyMMddHHmmssZ", "yyyy-MM-dd'T'hh:mm:ss+zzzz", date));
    } else {
        target.setValue(org.mdmi.core.engine.javascript.Utils.FormatDate("yyyyMMddHHmmssZ", "yyyy-MM-dd", date));
    }
}

function mapTSToDateTimeInstant(source, target) {
    target.setValue(org.mdmi.core.engine.javascript.Utils.FormatDate("yyyyMMddHHmmssZ", "yyyy-MM-dd'T'hh:mm:ss+zzzz", source.getValue('value')));
}

function mapDateTimeToTS(source, target) {
    //print(source.getValue());
    target.setValue('value', org.mdmi.core.engine.javascript.Utils.FormatDate("yyyy-MM-dd'T'hh:mm:ss", "yyyyMMddHHmmssZ", source.getValue()));
}

function mapDateTimeInstantToTS(source, target) {
    target.setValue('value', org.mdmi.core.engine.javascript.Utils.FormatDate("yyyy-MM-dd'T'hh:mm:ss+zzzz", "yyyyMMddHHmmssZ", source.getValue()));
}

function mapTSToString(source, target) {
    var date = source.getValue('value');
    if (date != null) {
        if (date.indexOf("+") > -1 || date.indexOf("-") > -1) {
            var datex = date.split('+');
            datex = datex[0].split('-');

            if (datex[0].length < 14) {
                date = datex[0] + "00" + date.substr(date.length - 5);
            }
            target.setValue(org.mdmi.core.engine.javascript.Utils.FormatDate("yyyyMMddHHmmssZ", "yyyy-MM-dd'T'hh:mm:ss+zzzz", date));
        } else {
            target.setValue(org.mdmi.core.engine.javascript.Utils.FormatDate("yyyyMMddHHmmssZ", "yyyy-MM-dd", date));
        }
    }
}

function mapTSToStringDate(source, target) {
    target.setValue(org.mdmi.core.engine.javascript.Utils.FormatDate("yyyyMMddHHmmssZ", "yyyy-MM-dd", source.getValue('value')));
}

function mapStringToTS(source, target) {
    target.setValue('value', org.mdmi.core.engine.javascript.Utils.FormatDate("yyyy-MM-dd'T'hh:mm:ss", "yyyyMMddHHmmssZ", source.getValue()));
}

function mapBLToBoolean(source, target) {
    target.setValue(source.getValue('value'));
}

function mapBooleanToBL(source, target) {
    target.setValue('value', source.getValue());
}

function mapIVL_PQToPhysicalQuantity(source, target) {

    if (source.getValue('unit') != null) {
        target.setValue('unit', source.getValue('unit'));
    }
    if (source.getValue('value') != null) {
        target.setValue('value', source.getValue('value'));
    }

    var low = source.getXValue('low');
    if (low) {
        target.setValueSafely('value', low.getValueByName('value'));
        target.setValueSafely('unit', low.getValueByName('unit'));
    }


    var high = source.getXValue('high');

    if (high) {

        target.setValueSafely('value', high.getValueByName('value'));
        target.setValueSafely('unit', high.getValueByName('unit'));
    }
}


function mapPhysicalQuantityToIVL_PQ(source, target) {
    target.setValue('value', source.getValue('value'));
    target.setValue('unit', source.getValue('unit'));
}

function mapIVL_PQToRange(source, target) {

    var low = source.getXValue('low');
    if (low) {
        target.setValueSafely('low.value', low.getValueByName('value'));
        target.setValueSafely('low.unit', low.getValueByName('unit'));

        target.setValueSafely('lowInclusive', low.getValueByName('inclusive'));
    }


    var high = source.getXValue('high');

    if (high) {
        target.setValueSafely('high.value', high.getValueByName('value'));
        target.setValueSafely('high.unit', high.getValueByName('unit'));

        target.setValueSafely('highInclusive', high.getValueByName('inclusive'));
    }


}

function mapANYToPhysicalQuantity(source, target) {
    var from_INT = source.getXValue('PQ').getValue();
    if (from_INT != null) {

        target.setValue('value', source.getValue('value'));
        target.setValue('unit', source.getValue('unit'));
    }
}

function mapPhysicalQuantityToANY(source, target) {
    var to_PQ = target.getXValue('PQ').getValue();
    if (to_PQ == null) {
        var xValue = target.getXValue('PQ');
        to_PQ = new XDataStruct(xValue);
        xValue.setValue(to_PQ);
    }
    to_PQ.setValue('value', source.getValue('value'));
    to_PQ.setValue('unit', source.getValue('unit'));
}

function mapIVL_INTToInteger(source, target) {
    target.setValue(source.getValue('value'));
}


function mapIntegerToIVL_INT(source, target) {
    target.setValue('value', source.getValue());
}


function mapSXCM_TSToDateTime(source, target) {
    target.setValue(org.mdmi.core.engine.javascript.Utils.FormatDate("yyyyMMddHHmmssZ", "yyyy-MM-dd'T'hh:mm:ss", source.getValue('value')));
}


function mapDateTimeToSXCM_TS(source, target) {
    target.setValue('value', source.getValue());
}


function mapPQToPhysicalQuantity(source, target) {

    if (source.getValue('value') != null) {
        target.setValue('value', source.getValue('value'));
    }

    if (source.getValue('unit') != null) {
        target.setValue('unit', source.getValue('unit'));
    }



}


function mapPhysicalQuantityToPQ(source, target) {

    if (source.getValue('value') != null) {
        target.setValue('value', source.getValue('value'));
    }

    if (source.getValue('unit') != null) {
        target.setValue('unit', source.getValue('unit'));
    }

    target.setValue('xsi:type', 'PQ');

}

function mapRTO_PQ_PQToPhysicalQuantity(source, target) {


}

function mapPhysicalQuantityToRTO_PQ_PQ(source, target) {

    target.setValueSafely('numerator.value', source.getValue('value'));
    target.setValueSafely('numerator.unit', source.getValue('unit'));

    target.setValueSafely('denominator.value', '1');
    target.setValueSafely('denominator.unit', 'day');

}


function mapAllergyConcernAuthorOrganizationPhoneContactTelecomToTEL(source, target) {



    if (source.getValue('use').startsWith('home')) {
        target.setValue('use', 'HP');
    } else
    if (source.getValue('use').startsWith('work')) {
        target.setValue('use', 'WP');
    } else
    if (source.getValue('use').startsWith('mobile')) {
        target.setValue('use', 'MC');
    } else {
        target.setValue('use', 'home');
    }

    if (source.getValue('value') != null) {
        target.setValue('value', 'tel:' + source.getValue('value'));
    }

}


function mapAllergyConcernAuthorOrganizationEmailContactTelecomToTEL(source, target) {



    if (source.getValue('use').startsWith('home')) {
        target.setValue('use', 'HP');
    } else
    if (source.getValue('use').startsWith('work')) {
        target.setValue('use', 'WP');
    } else
    if (source.getValue('use').startsWith('mobile')) {
        target.setValue('use', 'MC');
    } else {
        target.setValue('use', 'home');
    }

    if (source.getValue('value') != null) {
        target.setValue('value', 'mailto:' + source.getValue('value'));
    }

}


function mapAllergyConcernAuthorOrganizationFaxContactTelecomToTEL(source, target) {



    if (source.getValue('use').startsWith('home')) {
        target.setValue('use', 'HP');
    } else
    if (source.getValue('use').startsWith('work')) {
        target.setValue('use', 'WP');
    } else
    if (source.getValue('use').startsWith('mobile')) {
        target.setValue('use', 'MC');
    } else {
        target.setValue('use', 'home');
    }

    if (source.getValue('value') != null) {
        target.setValue('value', 'fax:' + source.getValue('value'));
    }

}


function mapAllergyConcernAuthorOrganizationPagerContactTelecomToTEL(source, target) {



    if (source.getValue('use').startsWith('home')) {
        target.setValue('use', 'HP');
    } else
    if (source.getValue('use').startsWith('work')) {
        target.setValue('use', 'WP');
    } else
    if (source.getValue('use').startsWith('mobile')) {
        target.setValue('use', 'MC');
    } else {
        target.setValue('use', 'home');
    }

    if (source.getValue('value') != null) {
        target.setValue('value', 'tel:' + source.getValue('value'));
    }

}


function mapAllergyConcernAuthorOrganizationSMSContactTelecomToTEL(source, target) {



    if (source.getValue('use').startsWith('home')) {
        target.setValue('use', 'HP');
    } else
    if (source.getValue('use').startsWith('work')) {
        target.setValue('use', 'WP');
    } else
    if (source.getValue('use').startsWith('mobile')) {
        target.setValue('use', 'MC');
    } else {
        target.setValue('use', 'home');
    }

    if (source.getValue('value') != null) {
        target.setValue('value', 'sms:' + source.getValue('value'));
    }

}


function mapAllergyConcernAuthorOrganizationURLContactTelecomToTEL(source, target) {



    if (source.getValue('use').startsWith('home')) {
        target.setValue('use', 'HP');
    } else
    if (source.getValue('use').startsWith('work')) {
        target.setValue('use', 'WP');
    } else
    if (source.getValue('use').startsWith('mobile')) {
        target.setValue('use', 'MC');
    } else {
        target.setValue('use', 'home');
    }

    if (source.getValue('value') != null) {
        target.setValue('value', 'http:' + source.getValue('value'));
    }

}


function mapAllergyObservationOrganizationPhoneContactTelecomToTEL(source, target) {



    if (source.getValue('use').startsWith('home')) {
        target.setValue('use', 'HP');
    } else
    if (source.getValue('use').startsWith('work')) {
        target.setValue('use', 'WP');
    } else
    if (source.getValue('use').startsWith('mobile')) {
        target.setValue('use', 'MC');
    } else {
        target.setValue('use', 'home');
    }

    if (source.getValue('value') != null) {
        target.setValue('value', 'tel:' + source.getValue('value'));
    }

}


function mapAllergyObservationOrganizationEmailContactTelecomToTEL(source, target) {



    if (source.getValue('use').startsWith('home')) {
        target.setValue('use', 'HP');
    } else
    if (source.getValue('use').startsWith('work')) {
        target.setValue('use', 'WP');
    } else
    if (source.getValue('use').startsWith('mobile')) {
        target.setValue('use', 'MC');
    } else {
        target.setValue('use', 'home');
    }

    if (source.getValue('value') != null) {
        target.setValue('value', 'mailto:' + source.getValue('value'));
    }

}


function mapAllergyObservationOrganizationFaxContactTelecomToTEL(source, target) {



    if (source.getValue('use').startsWith('home')) {
        target.setValue('use', 'HP');
    } else
    if (source.getValue('use').startsWith('work')) {
        target.setValue('use', 'WP');
    } else
    if (source.getValue('use').startsWith('mobile')) {
        target.setValue('use', 'MC');
    } else {
        target.setValue('use', 'home');
    }

    if (source.getValue('value') != null) {
        target.setValue('value', 'fax:' + source.getValue('value'));
    }

}


function mapAllergyObservationOrganizationPagerContactTelecomToTEL(source, target) {



    if (source.getValue('use').startsWith('home')) {
        target.setValue('use', 'HP');
    } else
    if (source.getValue('use').startsWith('work')) {
        target.setValue('use', 'WP');
    } else
    if (source.getValue('use').startsWith('mobile')) {
        target.setValue('use', 'MC');
    } else {
        target.setValue('use', 'home');
    }

    if (source.getValue('value') != null) {
        target.setValue('value', 'tel:' + source.getValue('value'));
    }

}


function mapAllergyObservationOrganizationSMSContactTelecomToTEL(source, target) {



    if (source.getValue('use').startsWith('home')) {
        target.setValue('use', 'HP');
    } else
    if (source.getValue('use').startsWith('work')) {
        target.setValue('use', 'WP');
    } else
    if (source.getValue('use').startsWith('mobile')) {
        target.setValue('use', 'MC');
    } else {
        target.setValue('use', 'home');
    }

    if (source.getValue('value') != null) {
        target.setValue('value', 'sms:' + source.getValue('value'));
    }

}


function mapAllergyObservationOrganizationURLContactTelecomToTEL(source, target) {



    if (source.getValue('use').startsWith('home')) {
        target.setValue('use', 'HP');
    } else
    if (source.getValue('use').startsWith('work')) {
        target.setValue('use', 'WP');
    } else
    if (source.getValue('use').startsWith('mobile')) {
        target.setValue('use', 'MC');
    } else {
        target.setValue('use', 'home');
    }

    if (source.getValue('value') != null) {
        target.setValue('value', 'http:' + source.getValue('value'));
    }

}

function mapStringToPhysicalQuantity(source, target) {
    target.setValue('value', source);
}

function mapPhysicalQuantityToString(source, target) {

    if (source.getValue('value') + null) {
        target.setValue(source.getValue('value'));
    }
}

function mapStringToInstanceIdentifier(source, target) {
    target.setValue('extension', source);
}

function mapStringToOrganizationInstanceIdentifier(source, target) {
    var st = "Organization/" + source;
    target.setValue('root', st);
}

function mapInstanceIdentifierToString(source, target) {
    var value;
    if (source.getValue('root') != null && source.getValue('extension') != null) {
        value = source.getValue('root') + ":" + source.getValue('extension');
    } else {
        if (source.getValue('root') != null) {
            value = source.getValue('root');
        }
        if (source.getValue('extension') != null) {
            value = source.getValue('extension');
        }
    }
    if (value != null) {
        target.setValue(value);
    }
}

function mapStringToAddress(source, target) {
    Utils.StringToAddress(source, target);
}

function mapAddressToString(source, target) {
    target.setValue(source.getXValueAsString('streetAddressLine') + ' ' + source.getXValueAsString('city') + ' ' + source.getXValueAsString('state') + ' ' + source.getXValueAsString('postalCode'));
}

function mapStringToPersonName(source, target) {
    Utils.StringToPatientName(source, target);
}

function mapPersonNameToString(source, target) {

    var personName = '';

    var prefixSource = source.getXValue('prefix');

    //	 var prefixTarget = target.getXValue('prefix');

    for (var prefixCtr = 0; prefixCtr < prefixSource.getValues().size(); prefixCtr++) {
        personName += ' ' + prefixSource.getValue(prefixCtr);
        //			prefixTarget.addValue(prefixSource.getValue(i));
    }

    var givenSource = source.getXValue('given');
    //		var givenTarget = target.getXValue('given');

    for (var givenCtr = 0; givenCtr < givenSource.getValues().size(); givenCtr++) {
        personName += ' ' + givenSource.getValue(givenCtr);
        //			givenTarget.addValue(givenSource.getValue(i));
    }

    var familySource = source.getXValue('family');
    //		var familyTarget = target.getXValue('family');

    for (var familyCtr = 0; familyCtr < familySource.getValues().size(); familyCtr++) {
        personName += ' ' + familySource.getValue(familyCtr);
        //			familyTarget.addValue(familySource.getValue(i));
    }

    target.setValue(personName);
}

function mapStringToCodedElement(source, target) {
    target.setValue('originalText', source);
}

function mapCodedElementToString(source, target) {
    target.setValue(source.getValue('code'));
}


function mapStringToTelecom(source, target) {
    target.setValue('value', source);
}

function mapTelecomToString(source, target) {
    target.setValue(source.getValue('value'));
}

function mapStringToBoolean(source, target) {
    target.setValue(source);
}

function mapStringToDateTime(source, target) {
    var date = source;
    if (date.indexOf("+") > -1 || date.indexOf("-") > -1) {
        var datex = date.split('+');
        datex = datex[0].split('-');

        if (datex[0].length < 14) {
            date = datex[0] + "00" + date.substr(date.length - 5);
        }
        target.setValue(org.mdmi.core.engine.javascript.Utils.FormatDate("yyyyMMddHHmmssZ", "yyyy-MM-dd'T'hh:mm:ss+zzzz", date));
    } else {
        target.setValue(org.mdmi.core.engine.javascript.Utils.FormatDate("yyyyMMddHHmmssZ", "yyyy-MM-dd", date));
    }
}

function mapDateTimeToString(source, target) {
    target.setValue(source.getValue());
}

function mapStringToInteger(source, target) {
    target.setValue(source);
}

function mapIntegerToString(source, target) {
    target.setValue(source.getValue());
}

function mapStringToIVL_TS(source, target) {
    target.setValue('value', org.mdmi.core.engine.javascript.Utils.FormatDate("yyyy-MM-dd'T'hh:mm:ss", "yyyyMMddHHmmssZ", source.getValue()));
}

function mapIVL_TSToString(source, target) {
    target.setValue(org.mdmi.core.engine.javascript.Utils.FormatDate("yyyyMMddHHmmssZ", "yyyy-MM-dd'T'hh:mm:ss", source.getValue('value')));

}

function mapCodedElementToANY(source, target) {}

function mapANYToCodedElement(source, target) {}

function mapCodedElementToII(source, target) {}

function mapIIToCodedElement(source, target) {}

function mapTelecomToContainer(source, target) {}

function mapContainerToTelecom(source, target) {}

function mapDateTimeToContainer(source, target) {}

function mapContainerToDateTime(source, target) {}

function mapStringToINT(source, target) {}

function mapINTToString(source, target) {
    target.setValue(source.getValue('value'));
}

function mapIntegerToII(source, target) {}

function mapIIToInteger(source, target) {}

function mapCodedElementToBoolean(source, target) {}

function mapBooleanToCodedElement(source, target) {}

function mapStringToCD(source, target) {}

function mapCDToString(source, target) {}

function mapCodedElementToIVL_INT(source, target) {}

function mapIVL_INTToCodedElement(source, target) {}

function mapINTToInteger(source, target) {
    target.setValue(source.getValue('value'));
}

function mapIntegerToINT(source, target) {
    target.setValue('value', source.getValue());
}

function mapPhysicalQuantityToIVXB_PQ(source, target) {}

function mapIVXB_PQToPhysicalQuantity(source, target) {
    target.setValueSafely('value', source.getValue('value'));
    target.setValueSafely('unit', source.getValue('unit'));
}

function mapDecimalToPQ(source, target) {}

function mapPQToDecimal(source, target) {
	target.setValue(source.getValue('value'));
}

function mapAddressToTEL(source, target) {}

function mapTELToAddress(source, target) {}

function isProviderOrganization(target) {
    if ('prov' === target.getXValue().getValueByName('code')) {
        return true;
    } else {
        return false;
    }
}

function isGuardian(target) {
	return target != null &&
	       typeof target.code === 'function' &&
	       target.code() === 'GUARD';
}

function isAssignedAuthor(target) {
    if ('author' === target.getXValue().getValueByName('code')) {
        return true;
    } else {
        return false;
    }
}

function sourceCheckFilter(target, properties) {
    if (properties.containsKey('VALUESET')) {
        if (properties.get('VALUESET').containsKey(target)) {
            return true;
        }
    }
    return false
}

function targetCheckFilter(target, properties) {
    if (properties.containsKey('VALUESET')) {
        if (properties.get('VALUESET').containsKey(target.value())) {
            return true;
        }
    }
    return false
}