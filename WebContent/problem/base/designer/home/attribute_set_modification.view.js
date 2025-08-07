sap.ui.jsview("problem.base.designer.home.attribute_set_modification", {
    getControllerName: function() {
        return "problem.base.designer.home.attribute_set_modification";
    },
    createContent: function(oController) {
        // defining veriables.
        attributeSetResponse = null;
        var string1Label 	= null;
        string1TF 			= null;
        var string2Label 	= null;
        string2TF 			= null;
        var string3Label 	= null;
        string3TF 			= null;
        var integer1Label 	= null;
        integer1TF 			= null;
        var integer2Label 	= null;
        integer2TF 			= null;
        var integer3Label 	= null;
        integer3TF 			= null;
        var float1Label 	= null;
        float1TF 			= null;
        var float2Label 	= null;
        float2TF 			= null;
        var float3Label 	= null;
        float3TF 			= null;
        var boolean1Label 	= null;
        boolean1TF 			= null;
        var boolean2Label 	= null;
        boolean2TF 			= null;
        var boolean3Label	= null;
        boolean3TF 			= null;
        var binary1Label 	= null;
        binary1TF 			= null;
        var binary2Label 	= null;
        binary2TF 			= null;
        var binary3Label 	= null;
        binary3TF 			= null;
        string1TF_flag 		= true;
        string2TF_flag 		= true;
        string3TF_flag 		= true;
        integer1TF_flag 	= true;
        integer2TF_flag 	= true;
        integer3TF_flag 	= true;
        float1TF_flag 		= true;
        float2TF_flag 		= true;
        float3TF_flag 		= true;
        boolean1TF_flag 	= true;
        boolean2TF_flag 	= true;
        boolean3TF_flag 	= true;
        binary1TF_flag 		= true;
        binary2TF_flag 		= true;
        binary3TF_flag 		= true;
        validEntry 			= true;
        var createAttrSetButton = null;
        var deleteAttrSetButton = null;
        createAttrSetModificationComponents();
        setLayouts();
        // this function is use to createAttribute set components.
        function createAttrSetModificationComponents() {
                string1Label = new sap.ui.commons.Label({
                    text: "String_1:",
                });
                // creating text field for Strint1
                string1TF = new sap.ui.commons.TextField({
                    change: function() {
                        validEntry = true;
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        string1TF_flag = false;
                        if (currentValue == '') {
                            this.setValueState(sap.ui.core.ValueState.Success);
                        } else if (currentValue.length > ValidationLimits.ATA_153_ATTRIBUTESET_STRING_MAX_LENGTH) {
                            validEntry = false;
                            mbox("ERROR", "String_1", ValidationMessages.ATA_0066_ATTRIBUTESET_STRING_MAX_ERROR);
             
                        } else if (currentValue.charAt("0") == " ") {
                            validEntry = false;
                            mbox("ERROR", "String_1", ValidationMessages.ATA_0016_EMPTY);
                        } else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            string1TF_flag = true;
                        }
                    }
                });
                string2Label = new sap.ui.commons.Label({
                    text: "String_2:",
                });
                // creating text field for Strint2
                string2TF = new sap.ui.commons.TextField({
                    change: function() {
                        validEntry = true;
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        string2TF_flag = false;
                        if (currentValue == '') {
                            this.setValueState(sap.ui.core.ValueState.Success);
                        } else if (currentValue.length > ValidationLimits.ATA_153_ATTRIBUTESET_STRING_MAX_LENGTH) {
                            validEntry = false;
                            mbox("ERROR", "String_2", ValidationMessages.ATA_0066_ATTRIBUTESET_STRING_MAX_ERROR);
                 
                        } else if (currentValue.charAt("0") == " ") {
                            validEntry = false;
                            mbox("ERROR", "String_2", ValidationMessages.ATA_0016_EMPTY);
                        } else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            string2TF_flag = true;
                        }
                    }
                });
                string3Label = new sap.ui.commons.Label({
                    text: "String_3:",
                });
                // creating text field for Strint3
                string3TF = new sap.ui.commons.TextField({
                    change: function() {
                        validEntry = true;
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        string3TF_flag = false;
                        if (currentValue == '') {
                            this.setValueState(sap.ui.core.ValueState.Success);
                        } else if (currentValue.length > ValidationLimits.ATA_153_ATTRIBUTESET_STRING_MAX_LENGTH) {
                            validEntry = false;
                            mbox("ERROR", "String_3", ValidationMessages.ATA_0066_ATTRIBUTESET_STRING_MAX_ERROR);
                   
                        } else if (currentValue.charAt("0") == " ") {
                            validEntry = false;
                            mbox("ERROR", "String_3", ValidationMessages.ATA_0016_EMPTY);
                        } else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            string3TF_flag = true;
                        }
                    }
                });
                integer1Label = new sap.ui.commons.Label({
                    text: "Integer_1:",
                });
                // creating text field for Integer1
                integer1TF = new sap.ui.commons.TextField({
                    change: function() {
                        validEntry = true;
                        integer1TF_flag = false;
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue.length > ValidationLimits.ATA_154_ATTRIBUTESET_INTEGER_MAX_LENGTH) {
                            validEntry = false;
                            mbox("ERROR", "Integer_1", ValidationMessages.ATA_0067_ATTRIBUTESET_INTEGER_MAX_ERROR);
                        } else if (!currentValue.match(ValidationRegex.ATA_202_NUMERIC)) {
                            validEntry = false;
                            mbox("ERROR", "Integer_1", ValidationMessages.ATA_009_NUMERIC);
                        } else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            integer1TF_flag = true;
                        }
                    }
                });
                integer2Label = new sap.ui.commons.Label({
                    text: "Integer_2:",
                });
                // creating text field for Integer2
                integer2TF = new sap.ui.commons.TextField({
                    change: function() {
                        validEntry = true;
                        integer2TF_flag = false;
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue.length > ValidationLimits.ATA_154_ATTRIBUTESET_INTEGER_MAX_LENGTH) {
                            validEntry = false;
                            mbox("ERROR", "Integer_2", ValidationMessages.ATA_0067_ATTRIBUTESET_INTEGER_MAX_ERROR);
                        } else if (!currentValue.match(ValidationRegex.ATA_202_NUMERIC)) {
                            validEntry = false;
                            mbox("ERROR", "Integer_2", ValidationMessages.ATA_009_NUMERIC);
                        } else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            integer2TF_flag = true;
                        }
                    }
                });
                integer3Label = new sap.ui.commons.Label({
                    text: "Integer_3:",
                });
                // creating text field for Integer3
                integer3TF = new sap.ui.commons.TextField({
                    change: function() {
                        validEntry = true;
                        integer3TF_flag = false;
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue.length > ValidationLimits.ATA_154_ATTRIBUTESET_INTEGER_MAX_LENGTH) {
                            validEntry = false;
                            mbox("ERROR", "Integer_3", ValidationMessages.ATA_0067_ATTRIBUTESET_INTEGER_MAX_ERROR);
                        } else if (!currentValue.match(ValidationRegex.ATA_202_NUMERIC)) {
                            validEntry = false;
                            mbox("ERROR", "Integer_3", ValidationMessages.ATA_009_NUMERIC);
                        } else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            integer3TF_flag = true;
                        }
                    }
                });
                float1Label = new sap.ui.commons.Label({
                    text: "Float_1:",
                });
                // creating text field for Float1
                float1TF = new sap.ui.commons.TextField({
                    change: function() {
                        validEntry = true;
                        float1TF_flag = false;
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue.length > ValidationLimits.ATA_155_ATTRIBUTESET_FLOAT_MAX_LENGTH) {
                            validEntry = false;
                            mbox("ERROR", "Float_1", ValidationMessages.ATA_0068_ATTRIBUTESET_FLOAT_MAX_ERROR);
                        } else if (!currentValue.match(ValidationRegex.ATA_205_FLOAT)) {
                            validEntry = false;
                            mbox("ERROR", "Float_1", ValidationMessages.ATA_0024_FLOAT);
                        } else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            float1TF_flag = true;
                        }
                    }
                });
                float2Label = new sap.ui.commons.Label({
                    text: "Float_2:",
                });
                // creating text field for Float2
                float2TF = new sap.ui.commons.TextField({
                    change: function() {
                        validEntry = true;
                        float2TF_flag = false;
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue.length > ValidationLimits.ATA_155_ATTRIBUTESET_FLOAT_MAX_LENGTH) {
                            validEntry = false;
                            mbox("ERROR", "Float_2", ValidationMessages.ATA_0068_ATTRIBUTESET_FLOAT_MAX_ERROR);
                        } else if (!currentValue.match(ValidationRegex.ATA_205_FLOAT)) {
                            validEntry = false;
                            mbox("ERROR", "Float_2", ValidationMessages.ATA_0024_FLOAT);
                        } else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            float2TF_flag = true;
                        }
                    }
                });
                float3Label = new sap.ui.commons.Label({
                    text: "Float_3:",
                });
                // creating text field for Float3
                float3TF = new sap.ui.commons.TextField({
                    change: function() {
                        validEntry = true;
                        float3TF_flag = false;
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue.length > ValidationLimits.ATA_155_ATTRIBUTESET_FLOAT_MAX_LENGTH) {
                            validEntry = false;
                            mbox("ERROR", "Float_3", ValidationMessages.ATA_0068_ATTRIBUTESET_FLOAT_MAX_ERROR);
                        } else if (!currentValue.match(ValidationRegex.ATA_205_FLOAT)) {
                            validEntry = false;
                            mbox("ERROR", "Float_3", ValidationMessages.ATA_0024_FLOAT);
                        } else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            float3TF_flag = true;
                        }
                    }
                });
                // creating field for Boolean Value
                boolean1Label = new sap.ui.commons.Label({
                    text: "Boolean_1:",
                });
                boolean1TF = new sap.ui.commons.DropdownBox();
                boolean2Label = new sap.ui.commons.Label({
                    text: "Boolean_2:",
                });
                boolean2TF = new sap.ui.commons.DropdownBox();
                boolean3Label = new sap.ui.commons.Label({
                    text: "Boolean_3:",
                });
                boolean3TF = new sap.ui.commons.DropdownBox();
                var booleanvalue = [];
                booleanvalue[booleanvalue.length] = "FALSE";
                booleanvalue[booleanvalue.length] = "TRUE";
                for (var item = 0; item < booleanvalue.length; item++) {
                    boolean1TF.addItem(new sap.ui.core.ListItem({
                        text: booleanvalue[item]
                    }));
                    boolean2TF.addItem(new sap.ui.core.ListItem({
                        text: booleanvalue[item]
                    }));
                    boolean3TF.addItem(new sap.ui.core.ListItem({
                        text: booleanvalue[item]
                    }));
                }
                binary1Label = new sap.ui.commons.Label({
                    text: "Binary_1:",
                });
                // creating text field for Binary1
                binary1TF = new sap.ui.commons.TextField({
                    change: function() {
                        validEntry = true;
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        binary1TF_flag = false;
                        if (currentValue == '') {
                            this.setValueState(sap.ui.core.ValueState.Success);
                        } else if (currentValue.length > ValidationLimits.ATA_157_ATTRIBUTESET_BINARY_MAX_LENGTH) {
                            validEntry = false;
                            mbox("ERROR", "Binary_1", ValidationMessages.ATA_0070_ATTRIBUTESET_BINARY_MAX_ERROR);
                   
                        } else if (currentValue.charAt("0") == " ") {
                            validEntry = false;
                            mbox("ERROR", "Binary_1", ValidationMessages.ATA_0016_EMPTY);
                        } else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            binary1TF_flag = true;
                        }
                    }
                });
                binary2Label = new sap.ui.commons.Label({
                    text: "Binary_2:",
                });
                // creating text field for Binary2
                binary2TF = new sap.ui.commons.TextField({
                    change: function() {
                        validEntry = true;
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        binary1TF_flag = false;
                        if (currentValue == '') {
                            this.setValueState(sap.ui.core.ValueState.Success);
                        } else if (currentValue.length > ValidationLimits.ATA_157_ATTRIBUTESET_BINARY_MAX_LENGTH) {
                            validEntry = false;
                            mbox("ERROR", "Binary_1", ValidationMessages.ATA_0070_ATTRIBUTESET_BINARY_MAX_ERROR);
              
                        } else if (currentValue.charAt("0") == " ") {
                            validEntry = false;
                            mbox("ERROR", "Binary_1", ValidationMessages.ATA_0016_EMPTY);
                        } else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            binary1TF_flag = true;
                        }
                    }
                });
                binary3Label = new sap.ui.commons.Label({
                    text: "Binary_3:",
                });
                // creating text field for Binary3
                binary3TF = new sap.ui.commons.TextField({
                    change: function() {
                        validEntry = true;
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        binary1TF_flag = false;
                        if (currentValue == '') {
                            this.setValueState(sap.ui.core.ValueState.Success);
                        } else if (currentValue.length > ValidationLimits.ATA_157_ATTRIBUTESET_BINARY_MAX_LENGTH) {
                            validEntry = false;
                            mbox("ERROR", "Binary_1", ValidationMessages.ATA_0070_ATTRIBUTESET_BINARY_MAX_ERROR);
                  
                        } else if (currentValue.charAt("0") == " ") {
                            validEntry = false;
                            mbox("ERROR", "Binary_1", ValidationMessages.ATA_0016_EMPTY);
                        } else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            binary1TF_flag = true;
                        }
                    }
                });
                // Create Add / Modify Attribute Set button
                createAttrSetButton = new sap.ui.commons.Button({
                    text: "Add / Modify Attribute Set",
                    style: sap.ui.commons.ButtonStyle.Accept,
                    press: createAttrSet
                });
                // Delete Attribute Set button
                deleteAttrSetButton = new sap.ui.commons.Button({
                    text: "Remove Attribute Set",
                    style: sap.ui.commons.ButtonStyle.Accept,
                    press: deleteAttrSet
                });
                attributeSetResponse = new sap.ui.commons.TextView({
                    design: sap.ui.commons.TextViewDesign.H5
                });
            }
            // this function is use to create application attribute.
        function createuserAttribute(applicationAttributeParam) {

                var data = {};
                var createJSONData = {};
                var ObjectTypeParam = entityName;
                var appAttrParam = "AttributeSetColumn/" + applicationAttributeParam;
                if (ObjectTypeParam != '') {
                    data.ApplicationAttribute = appAttrParam;
                    data.UserAttribute = applicationAttributeParam;
                    data.ObjectType = ObjectTypeParam;
                    createJSONData.KeyData = {
                        ApplicationAttribute: appAttrParam,
                        ObjectType: ObjectTypeParam
                    };
                    createJSONData.JSONEntityData = data;
                    createJSONData.Action = "addApplicationAttribute";
                    createJSONData.schemaName 		= schemaPackName;
                    createJSONData.cdsName 			= cdsName;
                    
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/designer/AttributeMapService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(createJSONData),
                        dataType: "json",
                        /*beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/
                        success: function(response) {
                            console.log("Result from Attribute Set==>", response);
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) statusTextView.setText(JSON.stringify(response.responseText));
                            else statusTextView.setText("Invalid Service Name");
                        },
                    });
                } else {
                    statusTextView.setText("Either Entity or Application Attribute is empty");
                }
            }
            // this function is use to create attribute set json data.
        function createAttrSetJSONData() {
                var count = 0;
                var createJSONData = {};
                var data = {};
                var ApplicationAttributeParam;
                if (string1TF.getValue() != null && string1TF.getValue().trim() != "") {
                    data.String_1 = string1TF.getValue();
                    ApplicationAttributeParam = "String_1";
                    createuserAttribute(ApplicationAttributeParam);
                    count++;
                }
                if (string2TF.getValue() != null && string2TF.getValue().trim() != "") {
                    data.String_2 = string2TF.getValue();
                    ApplicationAttributeParam = "String_2";
                    createuserAttribute(ApplicationAttributeParam);
                    count++;
                }
                if (string3TF.getValue() != null && string3TF.getValue().trim() != "") {
                    data.String_3 = string3TF.getValue();
                    ApplicationAttributeParam = "String_3";
                    createuserAttribute(ApplicationAttributeParam);
                    count++;
                }
                if (integer1TF.getValue() != null && !isNaN(parseInt(integer1TF.getValue()))) {
                    data.Integer_1 = parseInt(integer1TF.getValue());
                    ApplicationAttributeParam = "Integer_1";
                    createuserAttribute(ApplicationAttributeParam);
                    count++;
                }
                if (integer2TF.getValue() != null && !isNaN(parseInt(integer2TF.getValue()))) {
                    data.Integer_2 = parseInt(integer2TF.getValue());
                    ApplicationAttributeParam = "Integer_2";
                    createuserAttribute(ApplicationAttributeParam);
                    count++;
                }
                if (integer3TF.getValue() != null && !isNaN(parseInt(integer3TF.getValue()))) {
                    data.Integer_3 = parseInt(integer3TF.getValue());
                    ApplicationAttributeParam = "Integer_3";
                    createuserAttribute(ApplicationAttributeParam);
                    count++;
                }
                if (float1TF.getValue() != null && !isNaN(parseFloat(float1TF.getValue()))) {
                    data.Float_1 = parseFloat(float1TF.getValue());
                    ApplicationAttributeParam = "Float_1";
                    createuserAttribute(ApplicationAttributeParam);
                    count++;
                }
                if (float2TF.getValue() != null && !isNaN(parseFloat(float2TF.getValue()))) {
                    data.Float_2 = parseFloat(float2TF.getValue());
                    ApplicationAttributeParam = "Float_2";
                    createuserAttribute(ApplicationAttributeParam);
                    count++;
                }
                if (float3TF.getValue() != null && !isNaN(parseFloat(float3TF.getValue()))) {
                    data.Float_3 = parseFloat(float3TF.getValue());
                    ApplicationAttributeParam = "Float_3";
                    createuserAttribute(ApplicationAttributeParam);
                    count++;
                }
                if (boolean1TF.getValue() != null && (boolean1TF.getValue().trim() == "TRUE" /*|| boolean1TF.getValue().trim()=="FALSE"*/ )) {
                    data.Boolean_1 = boolean1TF.getValue();
                    ApplicationAttributeParam = "Boolean_1";
                    createuserAttribute(ApplicationAttributeParam);
                    count++;
                }
                if (boolean2TF.getValue() != null && (boolean2TF.getValue().trim() == "TRUE" /*|| boolean2TF.getValue().trim()=="FALSE"*/ )) {
                    data.Boolean_2 = boolean2TF.getValue();
                    ApplicationAttributeParam = "Boolean_2";
                    createuserAttribute(ApplicationAttributeParam);
                    count++;
                }
                if (boolean3TF.getValue() != null && (boolean3TF.getValue().trim() == "TRUE" /* || boolean3TF.getValue().trim()=="FALSE"*/ )) {
                    data.Boolean_3 = boolean3TF.getValue();
                    ApplicationAttributeParam = "Boolean_3";
                    createuserAttribute(ApplicationAttributeParam);
                    count++;
                }
                if (binary1TF.getValue() != null && binary1TF.getValue().trim() != "") {
                    data.Binary_1 = binary1TF.getValue();
                    ApplicationAttributeParam = "Binary_1";
                    createuserAttribute(ApplicationAttributeParam);
                    count++;
                }
                if (binary2TF.getValue() != null && binary2TF.getValue().trim() != "") {
                    data.Binary_2 = binary2TF.getValue();
                    ApplicationAttributeParam = "Binary_2";
                    createuserAttribute(ApplicationAttributeParam);
                    count++;
                }
                if (binary3TF.getValue() != null && binary3TF.getValue().trim() != "") {
                    data.Binary_3 = binary3TF.getValue();
                    ApplicationAttributeParam = "Binary_3";
                    createuserAttribute(ApplicationAttributeParam);
                    count++;
                }
                data.EntityName = entityName;
                data.EntityKey = objectKeyGlobal;
                createJSONData.EntityName = "AttributeSet";
                createJSONData.EntityName1 = entityName;
                createJSONData.SessionUser = sessionUserId;
                createJSONData.JSONEntityData = data;
                createJSONData.count = count;
                createJSONData.KeyData = {
                    EntityName: entityName,
                    EntityKey: objectKeyGlobal
                };
                createJSONData.KeyData1 = ENTITY_BASED_KEY;
                return createJSONData;
            }
            // this function is use to reset attribute value empty.
        function resetAttrSetFields() {
                string1TF.setValue("");
                string2TF.setValue("");
                string3TF.setValue("");
                integer1TF.setValue("");
                integer2TF.setValue("");
                integer3TF.setValue("");
                float1TF.setValue("");
                float2TF.setValue("");
                float3TF.setValue("");
                boolean1TF.setValue("");
                boolean2TF.setValue("");
                boolean3TF.setValue("");
                binary1TF.setValue("");
                binary2TF.setValue("");
                binary3TF.setValue("");
            }
            // this function is use to create attribute set.
        function createAttrSet() {
                if (validEntry) {
                    var data = createAttrSetJSONData();
                    if (data.count != 0) {
                    	data.schemaName = schemaPackName;
                    	data.cdsName 	= cdsName;
                    	 
                        $.ajax({
                            type: "POST",
                            url: "/" + schemaPackName + "/xsds/designer/AUAttributeSetService.xsjs",
                            contentType: "application/json",
                            data: JSON.stringify(data),
                            dataType: "json",
                            /*beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/
                            success: function(response) {
                                console.log("Result==>", response);
                                attributeSetResponse.setText(JSON.stringify(response));
                            },
                            error: function(response) {
                                console.log("Request Failed==>", response);
                                if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                                else attributeSetResponse.setText("Invalid Service Name");
                            },
                        });
                    } else attributeSetResponse.setText("Please Enter Attribute Set");
                } else mbox("ERROR", "Attribute Set", "Please Correct the Invalid Fields.");
            }
            // this function is use to delete attribute set.
        function deleteAttrSet() {
                var deleteJSONData = {};
                deleteJSONData.EntityName = "AttributeSet";
                deleteJSONData.SessionUser = sessionUserId;
                deleteJSONData.KeyData = {
                    EntityName: entityName,
                    EntityKey: objectKeyGlobal
                };
                deleteJSONData.schemaName 		= schemaPackName;
                deleteJSONData.cdsName 			= cdsName;
                
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/DeleteService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(deleteJSONData),
                    dataType: "json",
                    /*beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/
                    success: function(response) {
                        console.log("Result==>", response);
                        attributeSetResponse.setText(JSON.stringify(response));
                        resetAttrSetFields();
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
            // creating layout for attribute set.
        function setLayouts() {
            attrSetModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '680px',
                columns: 6,
                widths: ['65px', '160px', '65px', '160px', '65px', '165px']
            });
            attrSetModificationLayout.createRow(string1Label, string1TF, string2Label, string2TF, string3Label, string3TF);
            attrSetModificationLayout.createRow(integer1Label, integer1TF, integer2Label, integer2TF, integer3Label, integer3TF);
            attrSetModificationLayout.createRow(float1Label, float1TF, float2Label, float2TF, float3Label, float3TF);
            attrSetModificationLayout.createRow(boolean1Label, boolean1TF, boolean2Label, boolean2TF, boolean3Label, boolean3TF);
            attrSetModificationLayout.createRow(binary1Label, binary1TF, binary2Label, binary2TF, binary3Label, binary3TF);
            attrSetButtonCell1 = new sap.ui.commons.layout.MatrixLayoutCell();
            attrSetButtonCell1.setColSpan(2);
            attrSetButtonCell1.addContent(createAttrSetButton);
            attrSetButtonCell3 = new sap.ui.commons.layout.MatrixLayoutCell();
            attrSetButtonCell3.setColSpan(2);
            attrSetButtonCell3.addContent(deleteAttrSetButton);
            attrSetModificationLayout.createRow(attrSetButtonCell1, attrSetButtonCell3);
            attrSetResponse = new sap.ui.commons.layout.MatrixLayoutCell();
            attrSetResponse.setColSpan(6);
            attrSetResponse.addContent(attributeSetResponse);
            attrSetModificationLayout.createRow(attrSetResponse);
        }
        return attrSetModificationLayout;
    }
});