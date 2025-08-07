sap.ui.jsview("com.atachi.base.designer.appuser.appuser_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.appuser.appuser_modification";
    },
    createContent: function(oController) {
        var appUserModel	 = new sap.ui.model.json.JSONModel();
        var appUserCombo	 = null;
        ServerResponse		 = null;
        var useridComboLebel = null;
        var firstnameLabel	 = null;
        var firstnameTF		 = null;
        var lastnameLabel 	 = null;
        var lastnameTF  	 = null;
        var emailLabel		 = null;
        var emailTF          = null;
        var passwordLabel    = null;
        var passwordField    = null;
        var createButton     = null;
        var deleteButton     = null;
        ServerResponse       = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        createAppUserModificationComponents();
        setLayouts();
        if (objectKeyGlobal != 'Application User') {
            appUserCombo.setValue(objectKeyGlobal);
            try {
                appUserCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                UserId: objectKeyGlobal
            };
        }
        userid_flag    = true;
        firstName_flag = true;
        lastName_flag  = true;
        email_flag     = true;
        password_flag  = true;

        function createAppUserModificationComponents() {
                appUserCombo = new sap.ui.commons.ComboBox({
                    change: function() {
                        appUserCombo.setPlaceholder("Enter User Id");
                        userid_flag = false;
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue == '') mbox("ERROR", "UserID", ValidationMessages.ATA_0016_EMPTY);
                        else if (currentValue.length < ValidationLimits.ATA_101_APP_USER_ID_MIN_LENGTH) mbox("ERROR", "UserID", ValidationMessages.ATA_006_USER_ID_LENGTH_MIN_ERROR);
                        else if (currentValue.length > ValidationLimits.ATA_102_APP_USER_ID_MAX_LENGTH) mbox("ERROR", "UserID", ValidationMessages.ATA_007_USER_ID_LENGTH_MAX_ERROR);
                        else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "UserID", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                        else if (currentValue.charAt("0") == " ") mbox("ERROR", "UserID", ValidationMessages.ATA_0016_EMPTY);
                        else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            userid_flag = true;
                        }
                    }
                });
                appUserCombo.setTooltip("This field must be Alpha Numeric value");
                appUserCombo.setEditable(true);
                useridComboLebel = new sap.ui.commons.Label({
                    text    : "User ID:",
                    required: true,
                    labelFor: "useridCombo",
                });
                firstnameLabel = new sap.ui.commons.Label({
                    text    : "First Name:",
                    required: true,
                    labelFor: "firstname"
                });
                firstnameTF = new sap.ui.commons.TextField({
                    change: function() {
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        firstName_flag = false;
                        if (currentValue == '') {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            email_flag = true;
                        } else if (currentValue.length > ValidationLimits.ATA_103_APP_FIRSTNAME) mbox("ERROR", "FirstName", ValidationMessages.ATA_0011_FIRSTNAME_MAX_ERROR);
                        else if (!currentValue.match(ValidationRegex.ATA_203_ALPHABETS)) mbox("ERROR", "FirstName", ValidationMessages.ATA_0010_ALPHABETS);
                        else if (currentValue.charAt("0") == " ") mbox("ERROR", "FirstName", ValidationMessages.ATA_0016_EMPTY);
                        else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            firstName_flag = true;
                        }
                    }
                });
                firstnameTF.setPlaceholder("Enter First Name");
                firstnameTF.setTooltip("This field must be Alphabet value");
                lastnameLabel = new sap.ui.commons.Label({
                    text	: "Last Name:",
                    required: true,
                    labelFor: "lastname"
                });
                lastnameTF = new sap.ui.commons.TextField({
                    change: function() {
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        lastName_flag = false;
                        if (currentValue == '') {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            email_flag = true;
                        } else if (currentValue.length > ValidationLimits.ATA_104_APP_LASTNAME) mbox("ERROR", "LastName", ValidationMessages.ATA_0012_LASTNAME_MAX_ERROR);
                        else if (!currentValue.match(ValidationRegex.ATA_203_ALPHABETS)) mbox("ERROR", "LastName", ValidationMessages.ATA_0010_ALPHABETS);
                        else if (currentValue.charAt("0") == " ") mbox("ERROR", "LastName", ValidationMessages.ATA_0016_EMPTY);
                        else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            lastName_flag = true;
                        }
                    }
                });
                lastnameTF.setPlaceholder("Enter Last Name");
                lastnameTF.setTooltip("This field must be Alphabet value");
                emailLabel = new sap.ui.commons.Label({
                    text	: "Email Id:",
                    required: true,
                    labelFor: "emailid"
                });
                emailTF = new sap.ui.commons.TextField({
                    change: function() {
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        email_flag = false;
                        if (currentValue == '') {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            email_flag = true;
                        } else if (currentValue.length > ValidationLimits.ATA_105_APP_EMAIL_ID) mbox("ERROR", "Email", ValidationMessages.ATA_0013_EMAIL_MAX_ERROR);
                        else if (!currentValue.match(ValidationRegex.ATA_204_EMAIL)) mbox("ERROR", "Email", ValidationMessages.ATA_0015_EMAIL_FORMAT_ERROR);
                        else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            email_flag = true;
                        }
                    }
                });
                emailTF.setPlaceholder("Enter Email Id");
                emailTF.setTooltip("This field must be EmailID formate");
                passwordLabel = new sap.ui.commons.Label({
                    text	: "Password:",
                    required: true,
                    labelFor: "password"
                });
                passwordField = new sap.ui.commons.PasswordField({
                    value: "XXXXXXXX",
                    change: function() {
                        passwordField.setPlaceholder("Enter Password");
                        password_flag = false;
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue == '') mbox("ERROR", "Password", ValidationMessages.ATA_0016_EMPTY);
                        else if (currentValue.length < ValidationLimits.ATA_148_APP_USER_PASSWORD_MIN_LENGTH) mbox("ERROR", "Password", ValidationMessages.ATA_0061_USER_PASSWORD_LENGTH_MIN_ERROR);
                        else if (currentValue.length > ValidationLimits.ATA_106_APP_PASSWORD) mbox("ERROR", "Password", ValidationMessages.ATA_0014_PASSWORD_MAX_ERROR);
                        else if (currentValue.charAt("0") == " ") mbox("ERROR", "Password", ValidationMessages.ATA_0016_EMPTY);
                        else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            password_flag = true;
                        }
                    }
                }).setTooltip("This field must be AlphaNumeric");
                passwordField.setPlaceholder("Enter Password");
                createButton = new sap.ui.commons.Button({
                    text : "Add / Modify App User",
                    style: sap.ui.commons.ButtonStyle.Accept,
                    press: createAppUser
                });
                deleteButton = new sap.ui.commons.Button({
                    text : "Remove App User",
                    style: sap.ui.commons.ButtonStyle.Accept,
                    press: deleteAppUser
                });
                appUserCombo.attachChange(function() {
                    var selectedUserId = appUserCombo.getValue();
                    objectKeyGlobal = selectedUserId;
                    console.log("selectedUserId-" + selectedUserId);
                    viewModel1 = new sap.ui.model.json.JSONModel();
                    var oAttributeMapData = {};
                    oAttributeMapData.EntityName = "ApplicationUser";
                    oAttributeMapData.Condition = [{
                        ColumnName: "UserId",
                        Value: selectedUserId
                    }];
                    oAttributeMapData.OrderBy = [{
                        ColumnName: "UserId",
                        Desc: false
                    }];
                    oAttributeMapData.Projection = {
                        FirstName: true,
                        LastName : true,
                        EmailId  : true,
                        Password : true
                    };
                    oAttributeMapData.schemaName = schemaPackName;
                    oAttributeMapData.cdsName = cdsName;
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(oAttributeMapData),
                        dataType		: "json",
                        success: function(data) {
                            if (data.length > 0) {
                                viewModel1.setData({
                                    onSelectComb: data[0]
                                });
                                sap.ui.getCore().setModel(viewModel1, "onComboRows");
                                firstnameTF.bindValue("onComboRows>/onSelectComb/FirstName");
                                lastnameTF.bindValue("onComboRows>/onSelectComb/LastName");
                                emailTF.bindValue("onComboRows>/onSelectComb/EmailId");
                                passwordField.bindValue("onComboRows>/onSelectComb/Password");
                                console.log('Values binded');
                                if (sessionUserId == "admin") {
                                    appUserCombo.setEnabled(true);
                                    firstnameTF.setEnabled(true);
                                    lastnameTF.setEnabled(true);
                                    emailTF.setEnabled(true);
                                    passwordField.setEnabled(true);
                                    createButton.setEnabled(true);
                                    deleteButton.setEnabled(true);
                                } else if (selectedUserId == sessionUserId) {
                                    appUserCombo.setEnabled(false);
                                    deleteButton.setEnabled(false);
                                } else {
                                    appUserCombo.setEnabled(false);
                                    firstnameTF.setEnabled(false);
                                    lastnameTF.setEnabled(false);
                                    emailTF.setEnabled(false);
                                    passwordField.setEnabled(false);
                                    createButton.setEnabled(false);
                                    deleteButton.setEnabled(false);
                                }
                            } else {
                                firstnameTF.setValue("");
                                lastnameTF.setValue("");
                                emailTF.setValue("");
                                passwordField.setValue("");
                            }
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                });
            }
        function verifyInputField() {
                if (!userid_flag || appUserCombo.getValue() == '') {
                    appUserCombo.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "USer ID", ValidationMessages.ATA_0016_EMPTY);
                    return false;
                } else if (!firstName_flag || firstnameTF.getValue() == '') {
                    firstnameTF.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "FirstName", ValidationMessages.ATA_0016_EMPTY);
                    return false;
                } else if (!lastName_flag || lastnameTF.getValue() == "") {
                    lastnameTF.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "LastName", ValidationMessages.ATA_0016_EMPTY);
                    return false;
                } else if (!email_flag || emailTF.getValue() == '') {
                    emailTF.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "E-Mail ID", ValidationMessages.ATA_0016_EMPTY);
                    return false;
                } else if (!password_flag || passwordField.getValue() == '') {
                    passwordField.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Password", ValidationMessages.ATA_0016_EMPTY);
                    return false;
                }
                return true;
            }           
        function createAppUser() {
                var createJSONData = {};
                var data = {};
                var appUserId = appUserCombo.getValue().trim();
                objectKeyGlobal = appUserId;
                if (verifyInputField()) {
                    data.UserId = appUserId;
                    data.FirstName = firstnameTF.getValue();
                    data.LastName = lastnameTF.getValue();
                    data.EmailId = emailTF.getValue();
                    if (appUserId !== "admin" && passwordField.getValue() !== "XXXXXXXX") {
                        data.Password = passwordField.getValue();
                    }
                    createJSONData.EntityName = "ApplicationUser";
                    createJSONData.SessionUser = sessionUserId;
                    console.log("sessionId", sessionId);
                    console.log("sessionUserId", sessionUserId);
                    createJSONData.JSONEntityData = data;
                    createJSONData.KeyData = {
                        UserId: appUserId
                    };
                    createJSONData.schemaName = schemaPackName;
                    createJSONData.cdsName = cdsName;
                    ENTITY_BASED_KEY = createJSONData.KeyData;
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/AddOrUpdateService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(createJSONData),
                        dataType		: "json",
                        success			: function(response) {
                            console.log("Result==>", response);
                            ServerResponse.setText(JSON.stringify(response));
                            refreshTreeNode();
                        },
                        error			: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                } else {
                    ServerResponse.setText("Please correct the input fields.");
                }
            }
        function deleteAppUser() {
            var deleteJSONData = {};
            var appUserId = appUserCombo.getValue();
            objectKeyGlobal = appUserId;
            deleteJSONData.EntityName = "ApplicationUser";
            deleteJSONData.SessionUser = sessionUserId;
            deleteJSONData.KeyData = {
                UserId: appUserId
            };
            deleteJSONData.schemaName = schemaPackName;
            deleteJSONData.cdsName = cdsName;
            ENTITY_BASED_KEY = deleteJSONData.KeyData;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/DeleteService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(deleteJSONData),
                dataType		: "json",
                success			: function(response) {
                    console.log("Result==>", response);
                    ServerResponse.setText(JSON.stringify(response));
                    refreshTreeNode();
                    firstnameTF.setValue("");
                    lastnameTF.setValue("");
                    emailTF.setValue("");
                    passwordField.setValue("");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function refreshTreeNode() {
                var viewData = {};
                viewData.EntityName = "ApplicationUser";
                viewData.Projection = {
                    UserId: true
                };
                viewData.OrderBy = [{
                    ColumnName: "UserId",
                    Desc: false
                }];
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    success			: function(response) {
                        console.log("Result==>", response);
                        appUserModel.setData({
                            appUserRows: response
                        });
                        sap.ui.getCore().setModel(appUserModel, "appUserModel");
                    },
                    error			: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
        function setLayouts() {
            appUserModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width      : '680px',
                columns    : 5,
                widths     : ['160px', '160px', '150px', '150px', '50px']
            });
            appUserModificationLayout.createRow(useridComboLebel, appUserCombo);
            appUserModificationLayout.createRow(firstnameLabel, firstnameTF);
            appUserModificationLayout.createRow(lastnameLabel, lastnameTF);
            appUserModificationLayout.createRow(emailLabel, emailTF);
            appUserModificationLayout.createRow(passwordLabel, passwordField);
            appUserModificationLayout.createRow(createButton, deleteButton);
            appUserServerResponse = new sap.ui.commons.layout.MatrixLayoutCell();
            appUserServerResponse.setColSpan(4);
            appUserServerResponse.addContent(ServerResponse);
            appUserModificationLayout.createRow(appUserServerResponse);
        }
        return appUserModificationLayout;
    }
});