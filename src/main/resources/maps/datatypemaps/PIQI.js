try {
    load("nashorn:mozilla_compat.js");
} catch (e) {}
importPackage(org.mdmi.core.engine.javascript);

function mapStringToPhysicalQuantity(source, target) {
    target.setValue('value', source);
}

function mapPhysicalQuantityToString(source, target) {

    if (source.getValue('value') + null) {
        target.setValue(source.getValue('value'));
    }
}

function mapStringToCodedElement(source, target) {
    target.setValue('code', source);
}

function mapCodedElementToString(source, target) {
    target.setValue(source.getValue('code'));
}


function mapCodedElementToCodings(source, target) {
	if (source.getValue('code') != null) {
		target.setValueSafely('Coding.Code', source.getValue('code'));
 	}
//	if (source.getValue('codeSystem') != null) {
//	   target.setValueSafely('codings.coding.System', source.getValue('codeSystem'));
//	}
//	if (source.getValue('codeSystemName') != null) {
//	   target.setValueSafely('codings.coding.Display', source.getValue('codeSystemName'));
//	}
//	if (source.getValue('displayName') != null) {
	   target.setValueSafely('Text', source.getValue('displayName'));
//	}


}


function mapStringToPersonName(source, target) {
    Utils.StringToPatientName(source, target);
}

function mapPersonNameToString(source, target) {

    var personName = '';

    var prefixSource = source.getXValue('prefix');

    //	 var prefixTarget = target.getXValue('prefix');

    for (i = 0; i < prefixSource.getValues().size(); i++) {
        personName += ' ' + prefixSource.getValue(i);
        //			prefixTarget.addValue(prefixSource.getValue(i));
    }

    var givenSource = source.getXValue('given');
    //		var givenTarget = target.getXValue('given');

    for (i = 0; i < givenSource.getValues().size(); i++) {
        personName += ' ' + givenSource.getValue(i);
        //			givenTarget.addValue(givenSource.getValue(i));
    }

    var familySource = source.getXValue('family');
    //		var familyTarget = target.getXValue('family');

    for (i = 0; i < familySource.getValues().size(); i++) {
        personName += ' ' + familySource.getValue(i);
        //			familyTarget.addValue(familySource.getValue(i));
    }

    target.setValue(personName);
}

function mapStringToTelecom(source, target) {
    target.setValue('value', source);
}

function mapTelecomToString(source, target) {
    target.setValue(source.getValue('value'));
}

function mapStringToInstanceIdentifier(source, target) {
    target.setValue('extension', source);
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

function mapStringToBoolean(source, target) {
    target.setValue(source);
}

function mapStringToDateTime(source, target) {
    target.setValue(org.mdmi.core.engine.javascript.Utils.FormatDate("yyyyMMddHHmmssZ", "yyyy-MM-dd'T'hh:mm:ss", source));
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

function mapAddressToDataNode(source, target) {}

function mapDataNodeToAddress(source, target) {}

function mapStringToDataNode(source, target) {

  target.setValueSafely('value', source);
  target.setValueSafely('value', rawValue);

}
function generateGuidInsecure() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
        var r = Math.random() * 16 | 0;
        var v = (c === "x") ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

function mapPersonNameToDataNode(source, target) {
//	target.setValueSafely('nodeId', 'sourcexxxxxxx');
//  target.setValueSafely('value', 'sourcexxxxxxx');
//  target.setValueSafely('rawValue', 'sourceyyyyy');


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

  // target.setValueSafely('value', 'sourcexxxxxxx');
  //
  //  target.setValue(personName);

  	target.setValueSafely('nodeId', generateGuidInsecure());
    target.setValueSafely('value', personName);
    target.setValueSafely('rawValue', personName);


}


function mapDataNodeToString(source, target) {}

function mapCodedElementToDataNode(source, target) {}

function mapDataNodeToCodedElement(source, target) {}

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