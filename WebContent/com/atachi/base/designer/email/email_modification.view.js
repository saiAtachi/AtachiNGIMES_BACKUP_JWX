sap.ui.jsview("com.atachi.base.designer.email.email_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.email.email_modification";
    },
    createContent: function(oController) {
        var emailNameCombo = null;
        var emailNameComboLebel = null;
        var emailFirstNameLabel = null;
        var emailFirstNameTF = null;
        var emailLastNameLabel = null;
        var emailLastNameTF = null;
        var emailDescLabel = null;
        var emailDescTF = null;
        var createEmailButton = null;
        var deleteEmailButton = null;
        emailNameFlag = true;
        emailDescTFFlag = true;
        emailFirstNameTFFlag = true;
        emailLastNameTFFlag = true;
        createEmailComponents();
        setLayouts();
        if (objectKeyGlobal != 'Email') {
            emailNameValue = objectKeyGlobal;
            emailNameCombo.setValue(emailNameValue);
            try {
                emailNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                EmailName: objectKeyGlobal
            };
        }
        //create email components.
        function createEmailComponents() {
            emailNameCombo = new sap.ui.commons.ComboBox({
                change: function() {
                    emailNameFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        email_flag = true;
                    } else if (currentValue.length > ValidationLimits.ATA_105_APP_EMAIL_ID) mbox("ERROR", "Email", ValidationMessages.ATA_0013_EMAIL_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_204_EMAIL)) mbox("ERROR", "Email", ValidationMessages.ATA_0015_EMAIL_FORMAT_ERROR);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        emailNameFlag = true;
                    }
                    AttributeSetView = sap.ui.view({
                        viewName: "com.atachi.base.designer.home.attribute_set_modification",
                        type: sap.ui.core.mvc.ViewType.JS
                    });
                    AttributeSetPanel.removeAllContent();
                    AttributeSetPanel.addContent(AttributeSetView);
                }
            });
            emailNameCombo.setPlaceholder("Enter Email ID");
            emailNameCombo.setTooltip("This field should be Email ID");
            emailNameCombo.setEditable(true);
            emailNameComboTemplate = new sap.ui.core.ListItem({
                text: "{distinctEmail>EmailName}"
            });
            emailNameComboLebel = new sap.ui.commons.Label({
                text: "Email Name:",
                required: true,
                labelFor: "emailNameCombo"
            });
            emailFirstNameLabel = new sap.ui.commons.Label({
                text: "FirstName:",
                labelFor: "emailFirstNameTF"
            });
            // creating text field for first name.
            emailFirstNameTF = new sap.ui.commons.TextField({
                change: function() {
                    emailFirstNameTFFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH) mbox("ERROR", "First Name", ValidationMessages.ATA_0078_EMAILDESC_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_203_ALPHABETS)) mbox("ERROR", "First Name", ValidationMessages.ATA_0010_ALPHABETS);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "First Name", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        emailFirstNameTFFlag = true;
                    }
                }
            });
            emailFirstNameTF.setPlaceholder("Enter First Name");
            emailFirstNameTF.setTooltip("This field should be Alphabet");
            emailLastNameLabel = new sap.ui.commons.Label({
                text: "LastName:",
                labelFor: "emailLastNameTF"
            });
            // creating text field for last name.
            emailLastNameTF = new sap.ui.commons.TextField({
                change: function() {
                    emailLastNameTFFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH) mbox("ERROR", "Last Name", ValidationMessages.ATA_0037_EQMTDESC_LEVEL_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_203_ALPHABETS)) mbox("ERROR", "Last Name", ValidationMessages.ATA_0010_ALPHABETS);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "Last Name", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        emailLastNameTFFlag = true;
                    }
                }
            });
            emailLastNameTF.setPlaceholder("Enter Last Name");
            emailLastNameTF.setTooltip("This field should be Alphabet");
            emailDescLabel = new sap.ui.commons.Label({
                text: "Email Desc:",
                labelFor: "emailDescTF"
            });
            // create email Description text field.
            emailDescTF = new sap.ui.commons.TextField({
                change: function() {
                    emailDescTFFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH) mbox("ERROR", "Email Description", ValidationMessages.ATA_0037_EQMTDESC_LEVEL_LENGTH_MAX_ERROR);
                    /*else if(!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
					    	   mbox("ERROR","Email Description",ValidationMessages.ATA_008_ALPHA_NUMERIC);*/
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "Email Description", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        emailDescTFFlag = true;
                    }
                }
            });
            emailDescTF.setPlaceholder("Enter Email Description");
            emailDescTF.setTooltip("This field must be Alpha Numeric");
            // Create add / modify email button
            createEmailButton = new sap.ui.commons.Button({
                text: "Add / Modify Email",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: createEmail
            });
            // Delete email button
            deleteEmailButton = new sap.ui.commons.Button({
                text: "Remove Email",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: deleteEmail
            });
            // create email name Components.
            emailNameCombo.attachChange(function() {
                selectedEmailName = emailNameCombo.getValue();
                console.log("selectedCombo-" + selectedEmailName);
                singleEmailModel = new sap.ui.model.json.JSONModel();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "Email";
                oAttributeMapData.Condition = [{
                    ColumnName: "EmailName",
                    Value: selectedEmailName
                }];
                oAttributeMapData.schemaName = schemaPackName;
                oAttributeMapData.cdsName = cdsName;
                $.ajax({
                    type		: "POST",
                    url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                    contentType	: "application/json",
                    data		: JSON.stringify(oAttributeMapData),
                    dataType	: "json",
                    beforeSend	: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        if (data != "") {
                            singleEmailModel.setData({
                                emailValues: data[0]
                            });
                            console.log('singleEmailModel-' + singleEmailModel.getJSON());
                            sap.ui.getCore().setModel(singleEmailModel, "singleEmailModel");
                            emailDescTF.bindValue("singleEmailModel>/emailValues/EmailDescription");
                            emailFirstNameTF.bindValue("singleEmailModel>/emailValues/FirstName");
                            emailLastNameTF.bindValue("singleEmailModel>/emailValues/LastName");
                        } else {
                            emailDescTF.setValue("");
                            emailFirstNameTF.setValue("");
                            emailLastNameTF.setValue("");
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) {
                            //ServerResponse.setText(JSON.stringify(response.responseText));
                        } else ServerResponse.setText("Invalid Service Name");
                    },
                });
                // alert('execueted');
            });
            ServerResponse = new sap.ui.commons.TextView({
                design: sap.ui.commons.TextViewDesign.H5
            });
        }
        // this function is user to verify input field 
        function verifyInputField() {
            if (!emailNameFlag || emailNameCombo.getValue() == '') {
                emailNameCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Email Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!emailDescTFFlag) {
                emailDescTF.setValueState(sap.ui.core.ValueState.Error);
                return false;
            } else if (!emailFirstNameTFFlag) {
                emailFirstNameTF.setValueState(sap.ui.core.ValueState.Error);
                return false;
            } else if (!emailLastNameTFFlag) {
                emailLastNameTF.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }
            return true;
        }
        // this function is use to create email
        function createEmail() {
            var createJSONData = {};
            var data = {};
            var emailName = emailNameCombo.getValue();
            objectKeyGlobal = emailName;
            if (verifyInputField()) {
                data.EmailName = emailName;
                data.FirstName = emailFirstNameTF.getValue();
                data.LastName = emailLastNameTF.getValue();
                data.EmailDescription = emailDescTF.getValue();
                createJSONData.EntityName = "Email";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    EmailName: emailName
                };
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                ENTITY_BASED_KEY = createJSONData.KeyData;
                $.ajax({
                    type		: "POST",
                    url			: "/"+schemaPackName+"/xsds/designer/AddOrUpdateService.xsjs",
                    contentType	: "application/json",
                    data		: JSON.stringify(createJSONData),
                    dataType	: "json",
                    beforeSend	: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(JSON.stringify(response));
                        refreshEmail();
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            } else {
                ServerResponse.setText("Please correct the input fields.");
            }
        }
        // this function is use to delete email
        function deleteEmail() {
            var deleteJSONData = {};
            var emailName = emailNameCombo.getValue().trim();
            objectKeyGlobal = emailName;
            deleteJSONData.EntityName = "Email";
            deleteJSONData.SessionUser = sessionUserId;
            deleteJSONData.KeyData = {
                EmailName: emailName
            };
            deleteJSONData.schemaName = schemaPackName;
            deleteJSONData.cdsName = cdsName;
            ENTITY_BASED_KEY = deleteJSONData.KeyData;
            $.ajax({
                type		: "POST",
                url			: "/"+schemaPackName+"/xsds/designer/DeleteService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(deleteJSONData),
                dataType	: "json",
                beforeSend	: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(response) {
                    console.log("Result==>", response);
                    ServerResponse.setText(JSON.stringify(response));
                    refreshEmail();
                    emailNameCombo.setValue("");
                    emailFirstNameTF.setValue("");
                    emailLastNameTF.setValue("");
                    emailDescTF.setValue("");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        //this function is use to refreshEmail
        function refreshEmail() {
            var viewData = {};
            viewData.EntityName = "Email";
            viewData.Projection = {
                EmailName: true
            };
            viewData.OrderBy = [{
                ColumnName: "EmailName",
                Desc: false
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type		: "POST",
                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(viewData),
                dataType	: "json",
                beforeSend	: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(response) {
                    console.log("Result==>", response);
                    var emailModel = new sap.ui.model.json.JSONModel();
                    emailModel.setData({
                        emailRows: response
                    });
                    sap.ui.getCore().setModel(emailModel, "emailModel");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        // this function is use to set layout of email ui.
        function setLayouts() {
            emailModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '680px',
                columns: 5,
                widths: ['160px', '160px', '150px', '150px', '50px']
            });
            emailModificationLayout.createRow(emailNameComboLebel, emailNameCombo);
            emailModificationLayout.createRow(emailDescLabel, emailDescTF);
            emailModificationLayout.createRow(emailFirstNameLabel, emailFirstNameTF);
            emailModificationLayout.createRow(emailLastNameLabel, emailLastNameTF);
            emailModificationLayout.createRow(createEmailButton, deleteEmailButton);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            emailModificationLayout.createRow(serverResponseMLC);
        }
        return emailModificationLayout;
    }
});