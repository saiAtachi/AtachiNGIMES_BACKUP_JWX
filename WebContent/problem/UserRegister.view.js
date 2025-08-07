sap.ui.jsview("problem.UserRegister", {
    /**
     * Specifies the Controller belonging to this View. In the case that it is
     * not implemented, or that "null" is returned, this View does not have a
     * Controller.
     *
     * @memberOf reportproblem.login
     */
    getControllerName: function() {
        return "problem.UserRegister";
    },
    /**
     * Is initially called once after the Controller has been instantiated. It
     * is the place where the UI is constructed. Since the Controller is given
     * to this method, its event handlers can be attached right away.
     *
     * @memberOf reportproblem.login
     */
    createContent: function(oController) {
        console.log('Screen: UserRegistation.view.js');
        var userNameL = null;
        var emailTF = null;
        var registerButton = null;
        var ChangeButton = null;
        var problemResponse = null;
        var passwordTF = null;
        var rePasswordTF = null;
        var mobileNumberTF = null;
        var phoneNumberTF = null;
        var ServerResponse = null;
        var oCell = new sap.ui.commons.layout.MatrixLayoutCell({
            colSpan: 3
        });
        var oTV = new sap.ui.commons.TextView({
            text: 'Register User',
            design: sap.ui.commons.TextViewDesign.H1
        });
        var reportPanel = new sap.ui.commons.Panel({
            width: "1200px"
        });
        reportPanel.setTitle(new sap.ui.core.Title({
            text: "New User Registration"
        }));
        reportPanel.removeAllContent();
        userNameL = new sap.ui.commons.Label({
            text: "Enter User Name",
            required: true
        });
        emailL = new sap.ui.commons.Label({
            text: "Enter Email ID",
            required: true
        });
       
        mobileNumberL = new sap.ui.commons.Label({
            text: "Enter Mobile Number",
            required: true
        });
        phoneNumberL = new sap.ui.commons.Label({
            text: "Enter Phone Number"
        });
        problemResponse = new sap.ui.commons.TextView();
        userNameTF = new sap.ui.commons.TextField();
        emailTF = new sap.ui.commons.TextField();
        passwordTF = new sap.ui.commons.PasswordField();
        rePasswordTF = new sap.ui.commons.PasswordField();
        mobileNumberTF = new sap.ui.commons.TextField({
            maxLength: 10
        });
        phoneNumberTF = new sap.ui.commons.TextField({
            maxLength: 10
        });
        ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        ChangeButton = new sap.ui.commons.Button({
            text: "Change",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                changePassword();
            }
        });
        var OldPassword = new sap.ui.commons.Label({
            text: "Old Password:",
            labelFor: "Old PasswordTV"
        });
        var OldPasswordTV = new sap.ui.commons.TextField();
        var newPassword = new sap.ui.commons.Label({
            text: "New Password:",
            labelFor: "newPasswordTV"
        });
       
        var newPasswordTV = new sap.ui.commons.TextField();
        var passwordDialog = new sap.ui.commons.Dialog();
        passwordDialog.setKeepInWindow(true);
        passwordDialog.setWidth("320px");
        passwordDialog.setHeight("200px");
        passwordDialog.setTitle("Change Password");
        passwordDialog.setAutoClose(true);
        passwordDialog.addButton(buttonClose);
        passwordDialog.setDefaultButton(buttonClose);
        var buttonClose = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: closeDialog
        });

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        passwordDialog.addButton(buttonClose);
        var passwordDialogLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '280px',
            columns: 2,
            widths: ['80px', '160px']
        });
        passwordDialogLayout.createRow(OldPassword, OldPasswordTV);
        passwordDialogLayout.createRow(newPassword, newPasswordTV);
        passwordDialogLayout.createRow(new sap.ui.commons.layout.MatrixLayoutCell());
        passwordDialogLayout.createRow(new sap.ui.commons.layout.MatrixLayoutCell());
        passwordDialog.addContent(passwordDialogLayout);
        function changePassword() {
                var data = {};
                var createJSONData = {};
                data.EntityName = "SupportUserDetails";
                data.Password = OldPasswordTV.getValue();
                data.newPassword = newPasswordTV.getValue();
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    UserName: userNameTF.getValue()
                };
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/report_problem/passwordChange.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createJSONData),
                    dataType: "json",
                    success: function(data) {
                        alert(data);
                    }
                });
            }
            ////////////////////////////////////	 
        function processPasswordUser() {
            iTabStrip = new sap.ui.commons.TabStrip();
            iTabStrip.attachClose(function(oEvent) {
                var oTabStrip = oEvent.oSource;
                oTabStrip.closeTab(oEvent.getParameter("index"));
            });
            newUserTab = new sap.ui.commons.Tab();
            newUserTab.setTitle(new sap.ui.core.Title({
                text: "Password User",
                icon: "images/pencil.png"
            }));
            operationsTab = new sap.ui.commons.Tab();
            newUserPage = sap.ui.view({
                viewName: "problem.UserPasswordChange",
                type: sap.ui.core.mvc.ViewType.JS
            });
            newUserTab.addContent(newUserPage);
            iTabStrip.addTab(newUserTab);
            attachNewPenal();
           
            function attachNewPenal() {
                panel = sap.ui.getCore().byId("idContainer");
                panel.setTitle(new sap.ui.core.Title({
                    text: "Application Home "
                }));
                panel.setCollapsed(false);
                panel.removeAllContent();
                panel.addContent(iTabStrip);
            }
        }
        registerButton = new sap.ui.commons.Button({
            text: "Register",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                var chars = "ABCDEFGHIJKLMNOPQRSTUVWXTZabcdefghiklmnopqrstuvwxyz";
                var string_length = 8;
                var randomstring = '';
                var charCount = 0;
                var numCount = 0;
                for (var i = 0; i < string_length; i++) {
                    if ((Math.floor(Math.random() * 2) == 0) && numCount < 3 || charCount >= 5) {
                        var rnum = Math.floor(Math.random() * 10);
                        randomstring += rnum;
                        numCount += 1;
                    } else {
                        var rnum = Math.floor(Math.random() * chars.length);
                        randomstring += chars.substring(rnum, rnum + 1);
                        charCount += 1;
                    }
                }
                if (verifyInputField()) {
                    var createJSONData = {};
                    var data = {};
                    data.UserName = userNameTF.getValue();
                    data.EmailId = emailTF.getValue();
                    
                    data.Password = "FRST" + randomstring;
                    data.Mobile = mobileNumberTF.getValue();
                    data.PhoneNumber = phoneNumberTF.getValue();
                    createJSONData.EntityName = "SupportUserDetails";
                    createJSONData.EntityName = "ApplicationUser";
                    createJSONData.JSONEntityData = data;
                    createJSONData.KeyData = {
                        UserName: userNameTF.getValue(),
                        
                    };
                    createJSONData.schemaName = schemaPackName;
                    createJSONData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/login/RegisterUser.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(createJSONData),
                        dataType: "json",
                        beforeSend: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(response) {
                            if (response != "UserId Is Alredy Exit.") {
                                var toAddressList = emailTF.getValue();
                                console.log("Email List=" + toAddressList);
                                var subject = "NGIMES Login Password";
                                var body = "Thank you to Login With NGIMES Your User Id is:- " + userNameTF.getValue() + " and Password is :- " + "FRST" + randomstring + " Use this password To Login with NGIMES.";
                                var toAddress = [];
                                if (toAddressList != null && toAddressList.length > 0) {
                                    backButton.setEnabled(false);
                                    var aUrl1 = 'https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/sendemail?';
                                    var aUrl2 = '';
                                    aUrl1 = aUrl1 + "flag=" + "post";
                                   
                                    var bodyVar = "Hi,you have registered sucessfully with NGIMES Application.Please find your User Details Below";
                                    bodyVar = bodyVar + "\r" + "User ID :==" + userNameTF.getValue(); //+"\r"+"PassWord :=="+passwordTF.getValue();
                                    bodyVar = bodyVar + "PassWord :==" + "FRST" + randomstring;
                                    bodyVar = bodyVar + " you have change the password click on the link:(https://jwxb58cb6644.us1.hana.ondemand.com/AtachiNGIMES/WebContent/NewPassword.html)";
                                    aUrl1 = aUrl1 + "&body=" + bodyVar;
                                   
                                    aUrl1 = aUrl1 + "&subject=" + "NGIMES Application User Details";
                                   
                                    aUrl1 = aUrl1 + "&toAddresList=" + emailTF.getValue();
                                    aUrl1 = aUrl1 + "&fromAddress=" + "ngimes@atachisystems.com";
                                    console.log("passing params as data::" + aUrl1);
                                    $.ajax({
                                            url: aUrl1,
                                            method: 'POST',
                                            success: function(myTxt) {
                                                console.log(myTxt);
                                                if (myTxt == "Email Sent") {
                                                    alert("Register Sucess::Login Password & UserName Sent to your Mail ID");
                                                    backButton.setEnabled(true);
                                                    userNameTF.setValue("");
                                                    emailTF.setValue("");
                                                    mobileNumberTF.setValue("");
                                                }
                                            },
                                            error: function(jqXHR, textStatus, errorThrown) {
                                                if (jqXHR.responseText == undefined) {
                                                    console.log('undefined value from server');
                                                } else {
                                                    console.log(jqXHR.responseText);
                                                }
                                            }
                                        })
                                       
                                }
                            }
                            ServerResponse.setText(response);
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                }
            }
        });

        function addURLParams(url, paranName, paramValue) {
                url = url + paranName + '=' + paramValue + '&';
                return url;
            }
            
        function verifyInputField() {
                var userName = userNameTF.getValue();
                var tempMobLet = mobileNumberTF.getValue().length;
                console.log("userName= ", userName);
                //password_flag = false;
                console.log("mobileNumberTF.length", mobileNumberTF.getValue().length);
                if (userName == "") {
                    userNameTF.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "User Name", "Enter User Name.");
                    return false;
                }
               
                else if (emailTF.getValue() == "") {
                    emailTF.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Email Id", "Enter Email Id.");
                    return false;
                } else if (!emailTF.getValue().match(ValidationRegex.ATA_204_EMAIL)) {
                    emailTF.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Email", ValidationMessages.ATA_0015_EMAIL_FORMAT_ERROR);
                    return false;
                }
                
                else if (mobileNumberTF.getValue() == "") {
                    mobileNumberTF.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Mobile Number", "Enter The Mobile Number.");
                    return false;
                } else if (tempMobLet != 10) {
                    mobileNumberTF.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Mobile Number", "Length Must Be 10 Digits");
                    return false;
                } else if (!mobileNumberTF.getValue().match(ValidationRegex.ATA_202_NUMERIC)) {
                    mobileNumberTF.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Mobile Number", ValidationMessages.ATA_009_NUMERIC);
                    return false;
                }
               
                return true;
            }
        passwordTF = new sap.ui.commons.PasswordField({
            value: "",
            change: function() {
                passwordTF.setPlaceholder("Enter Password");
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
        passwordTF.setPlaceholder("Enter Password");
        rePasswordTF = new sap.ui.commons.PasswordField({
            value: "",
            change: function() {
                rePasswordTF.setPlaceholder("Enter Re Type_Password");
                //rePassword_flag = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                rePassword_flag = false;
                if (rePasswordTF.getValue() == passwordTF.getValue()) {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    rePassword_flag = true;
                    mbox("ANSWER", " PASSWORD", "Password is correctly matched ");
                    return false;
                } else if (rePasswordTF.getValue() !== passwordTF.getValue()); {
                    this.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "RETYPE PASSWORD", " Please Enter correct Password");
                    return false;
                }
            }
        });
        rePasswordTF.setPlaceholder("Enter retype Password Name");
        rePasswordTF.setTooltip("This field must be Alphabet value");
        
        userNameTF = new sap.ui.commons.TextField({
            change: function() {
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                userName_flag = false;
                if (currentValue == '') {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    email_flag = true;
                } else if (currentValue.length > ValidationLimits.ATA_103_APP_FIRSTNAME) mbox("ERROR", "UserName", ValidationMessages.ATA_0011_FIRSTNAME_MAX_ERROR);
                else if (!currentValue.match(ValidationRegex.ATA_203_ALPHABETS)) mbox("ERROR", "UserName", ValidationMessages.ATA_0010_ALPHABETS);
                else if (currentValue.charAt("0") == " ") mbox("ERROR", "UserName", ValidationMessages.ATA_0016_EMPTY);
                else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    userName_flag = true;
                }
            }
        });
        userNameTF.setPlaceholder("Enter First Name");
        userNameTF.setTooltip("This field must be Alphabet value");
       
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
        mobileNumberTF = new sap.ui.commons.TextField({
            change: function() {
                mobileNumberTFFlag = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (currentValue == '') mbox("ERROR", "mobileNumber", ValidationMessages.ATA_0016_EMPTY);
                else if (currentValue.length > ValidationLimits.ATA_169_NUM_MAX_LENGTH) mbox("ERROR", "mobileNumber", ValidationMessages.ATA_0093_NUM_MAX_LENGTH_ERROR);
                else if (!currentValue.match(ValidationRegex.ATA_202_NUMERIC)) mbox("ERROR", "MobileNumber", ValidationMessages.ATA_009_NUMERIC);
                else if (currentValue.charAt("0") == " ") mbox("ERROR", "MobileNumber", ValidationMessages.ATA_0016_EMPTY);
                else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    mobileNumberTFFlag = true;
                }
            }
        });
        mobileNumberTF.setPlaceholder("Enter mobileNumber");
        mobileNumberTF.setTooltip("This field must be Numaric");
        //back Button function  
        var backButton = new sap.ui.commons.Button({
            text: "Back",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                window.location.href = window.location.href;
            }
        });
        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(4);
        serverResponseMLC.addContent(ServerResponse);
        var problemLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '100%',
           
        });
        var userLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '100%',
            
        });
        userLayout.createRow(userNameL, userNameTF);
        userLayout.createRow(emailL, emailTF);
        
        userLayout.createRow(mobileNumberL, mobileNumberTF);
        userLayout.createRow(phoneNumberL, phoneNumberTF);
        userLayout.createRow(backButton, registerButton);
       
        userLayout.createRow(serverResponseMLC);
        reportPanel.addContent(userLayout);
        oCell.addContent(reportPanel);
        problemLayout.createRow(oCell);
        return problemLayout;
    }
});