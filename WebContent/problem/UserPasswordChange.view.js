sap.ui.jsview("problem.UserPasswordChange", {
	
	
	getControllerName : function() {
		return "problem.UserPasswordChange";
	},

	
	createContent : function(oController) {
	console.log('Screen: UserPasswordChange.view.js');
		
	    var UserName =null;//500
	    var userNameTF=null;//500
	    var versionFlag =null;
	    
	    var login_mxLayout1 = null;
	    var loginResponse1 = null;
		var loginResponse2 = null;
		var loginResponse3 = null;
		var loginResponse4 = null;
		
	    
		var OldPassword = null;
		var OldPasswordTV = null;
		var newPassword=null;
		var newPasswordTV=null;
		var rePasswordTF = null;
		
		
		var submmitButton = null;
		var ServerResponse=null;
		
		
		

		
		var oCell = new sap.ui.commons.layout.MatrixLayoutCell({
			colSpan: 3 });
		
		var oTV = new sap.ui.commons.TextView({
			text : 'Password User',
			design : sap.ui.commons.TextViewDesign.H1 });

		ServerResponse = new sap.ui.commons.TextView({
			
			design : sap.ui.commons.TextViewDesign.H5
		  });
		
          
           
        var OldPassword = new sap.ui.commons.Label({
			text : "Old Password :",
			labelFor : "Old PasswordTV"
		 });
		
		var OldPasswordTV = new sap.ui.commons.TextField();
        var newPassword = new sap.ui.commons.Label({
			text : "New Password :",
			labelFor : "newPasswordTV" 
		 });
		
		rePasswordL = new sap.ui.commons.Label({
			text : "ReNew Password :",
			required : true

		});
		var newPasswordTV = new sap.ui.commons.TextField();
		rePasswordTF = new sap.ui.commons.PasswordField();
        
		var UserName =new sap.ui.commons.Label({
			text : "UserName :",
			required : true

		});
		var OldPasswordTV = new sap.ui.commons.TextField();
		var newPasswordTV = new sap.ui.commons.TextField();
		rePasswordTF = new sap.ui.commons.PasswordField();
		var userNameTF=new sap.ui.commons.TextField();
		
		var welcome = new sap.ui.commons.Label();
		welcome.setText("WELCOME TO USER ");
		welcome.setDesign(sap.ui.commons.LabelDesign.Bold);
		
		UserName.setDesign(sap.ui.commons.LabelDesign.Bold);
		rePasswordL.setDesign(sap.ui.commons.LabelDesign.Bold);
		OldPassword.setDesign(sap.ui.commons.LabelDesign.Bold);
		newPassword.setDesign(sap.ui.commons.LabelDesign.Bold);
		
		var submmitButton = new sap.ui.commons.Button({
			style: sap.ui.commons.ButtonStyle.Accept,
			text : "Submit",
		    press : function(){
		    	
			verifyInputField();
			if(newPasswordTV.getValue().trim()!=null && newPasswordTV.getValue().trim()!="" && rePasswordTF.getValue().trim()!=null && rePasswordTF.getValue().trim()!="" )
				
			if(newPasswordTV.getValue()== rePasswordTF.getValue())
			changePassword();
			OldPasswordTV.setValue("");
			newPasswordTV.setValue("");
			rePasswordTF.setValue("");
			userNameTF.setValue("");
				
			}
		
		 });
		
		var backButton = new sap.ui.commons.Button({
			text : "Back",
			style : sap.ui.commons.ButtonStyle.Accept,
	 		press:function(){
			openRequestedPopup();
				
			}

		});
		
		//password change function
		function changePassword(){
			var data = {};
		    var createJSONData = {};
		    data.EntityName = "SupportUserDetails";
	    	data.Password = OldPasswordTV.getValue();
	    	data.newPassword = newPasswordTV.getValue();
	    	createJSONData.JSONEntityData = data;
			createJSONData.KeyData = {
			UserName : userNameTF.getValue()
			};
			$.ajax({
				type : "POST",
				url : "/AtachiNGIMES/xsds/report_problem/passwordChange.xsjs",

				contentType : "application/json",
				data : JSON.stringify(createJSONData),
				dataType : "json",
                success : function(data) {
				
				alert(data);
					
				}});
			
	     }
	     function verifyInputField (){
			 var OldPassword=OldPasswordTV.getValue();
             if(OldPassword == ""){
				 
		     mbox("ERROR","OLD PASSWORD"," Plz Enter Old_Password.");
		     return false;
			 } 
			 else if(newPasswordTV.getValue()== ""){
				    newPasswordTV.setValueState(sap.ui.core.ValueState.Error);
				    mbox("ERROR","PASSWORD","Please Enter The New Password.");
				 return false;
			 } else if(!newPasswordTV.getValue().match()){
				       mbox("ERROR","PASSWORD","Please Enter The New Password.");
				 return false;
				 
			 }
			   else if(rePasswordTF.getValue()== ""){
			     rePasswordTF.setValueState(sap.ui.core.ValueState.Error);
				 mbox("ERROR","RETYPE PASSWORD", "ReEnter The New Password");
	             return false;
			 }else if(!rePasswordTF.getValue().match(newPasswordTV.getValue())){
				 mbox("ERROR","RETYPE PASSWORD", "ReEnter The New Password");
	             return false;
				 
			 }
			 return true;
		 }
		 // password validation..start

		 newPasswordTV= new sap.ui.commons.PasswordField(
					{
						value:"",
						change : function() {
							newPasswordTV.setPlaceholder("Enter Password");
							password_flag = false;
							var currentValue = this.getValue();
							this
									.setValueState(sap.ui.core.ValueState.Error);

							if (currentValue == '')
								mbox(
										"ERROR",
										"Password",
										ValidationMessages.ATA_0016_EMPTY);
							else if (currentValue.length < ValidationLimits.ATA_148_APP_USER_PASSWORD_MIN_LENGTH)
								mbox(
										"ERROR",
										"Password",
										ValidationMessages.ATA_0061_USER_PASSWORD_LENGTH_MIN_ERROR);
							else if (currentValue.length > ValidationLimits.ATA_106_APP_PASSWORD)
								mbox(
										"ERROR",
										"Password",
										ValidationMessages.ATA_0014_PASSWORD_MAX_ERROR);
							else if(currentValue.charAt("0") == " ")
								 mbox("ERROR","Password",ValidationMessages.ATA_0016_EMPTY);
							else {
								this
										.setValueState(sap.ui.core.ValueState.Success);
								password_flag = true;
							}

						}
					})
		 
		 
		 //repassword code validation start....
         
         rePasswordTF= new sap.ui.commons.PasswordField(
 				{
 					value:"",
					change : function() {
						rePasswordTF.setPlaceholder("Enter Re Type_Password");
						//rePassword_flag = false;
						var currentValue = this.getValue();
						this.setValueState(sap.ui.core.ValueState.Error);
						 rePassword_flag = false;

						if (rePasswordTF.getValue() == newPasswordTV.getValue())
						{
							this.setValueState(sap.ui.core.ValueState.Success);
							rePassword_flag = true;
							//mbox("ANSWER"," PASSWORD", "Password is correctly matched ");
				             return false;
						} 
						else if(rePasswordTF.getValue() !== newPasswordTV.getValue());
						{
							this.setValueState(sap.ui.core.ValueState.Error);
							mbox("ERROR","RETYPE PASSWORD", " Please Enter correct Password");
							
				             return false;
				        } 
						
 			
					}
 				});
         
         
         //////password validation End ////////
		 
		//place holder and settooltip here 
			
			OldPasswordTV.setPlaceholder("Enter OldPassword Here");
			OldPasswordTV.setTooltip("Enter OldPassword Here");
			
			newPasswordTV.setTooltip("Enter The NewPassword");
		    newPasswordTV.setPlaceholder("Enter The New Password");
		    
		    rePasswordTF.setPlaceholder("Enter retype Password");
		    rePasswordTF.setTooltip("Enter retype New Password");
		    userNameTF.setPlaceholder("Enter The User Name");
		    userNameTF.setTooltip("Enter The User Name");
		    /////////////////////
		  var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
			serverResponseMLC.setColSpan(4);
			serverResponseMLC.addContent(ServerResponse);
			
			// creating layout for login ui.
			
			
			var userLayout = new sap.ui.commons.layout.MatrixLayout({

				layoutFixed : true,
				width : '100%',
				columns : 5,
				widths : [ '100px', '180px', '200px', '200px', '100px' ]
			});
			login_mxLayout1 = new sap.ui.commons.layout.MatrixLayout({
				id : "login_mxLayout1",
				text:"PasswordChange",
				layoutFixed : true,
				width : '100%',
				columns : 5,
				widths : [ '100px', '180px', '200px', '200px', '100px' ]
			});
			
			login_mxLayout1.createRow('',welcome);
			//login_mxLayout1.createRow('');
			login_mxLayout1.createRow(UserName, userNameTF);
			login_mxLayout1.createRow(OldPassword,OldPasswordTV);
			login_mxLayout1.createRow(newPassword, newPasswordTV);
			login_mxLayout1.createRow(rePasswordL, rePasswordTF);
			
			var emptyCell = new sap.ui.commons.layout.MatrixLayoutCell("emptyCell");
			
			login_mxLayout1.createRow(backButton,submmitButton);//, login_loginButton);//,submmitButton);
			login_mxLayout1.placeAt("content1");
			return login_mxLayout1;
			login_loginButton.focus();

		//}
		function focusLoginButton() {
			login_loginButton.focus();

		}
		/*//user layout function
		   userLayout.createRow(UserName,userNameTF);//not accepting
			userLayout.createRow(OldPassword,OldPasswordTV);
			userLayout.createRow(newPassword,newPasswordTV);
			userLayout.createRow(rePasswordL, rePasswordTF);
			
			//userLayout.createRow(backButton);
			userLayout.createRow(submmitButton);
			
			
			
			userLayout.createRow(serverResponseMLC);
			
			//panel remove option 
			
		//	reportPanel.addContent(userLayout);
			//oCell.addContent(reportPanel);
			
			
			
			oCell.addContent(userLayout);
			
			*/
			//problemLayout.createRow(oCell,homeButton);
			
			
		//reloadfunction 
	
		var windowObjectReference;
		function openRequestedPopup() {
		  windowObjectReference = window.open("https://jwxb58cb6644.us1.hana.ondemand.com/AtachiNGIMES/WebContent/ReportProblem.html", "CNN_WindowName");
		}
		
		OldPasswordTV.setPlaceholder("Enter OldPassword Here");
		OldPasswordTV.setTooltip("Enter OldPassword Here");
		
		newPasswordTV.setTooltip("Enter The NewPassword");
	    newPasswordTV.setPlaceholder("Enter The New Password");
	    
	    rePasswordTF.setPlaceholder("Enter retype Password");
	    rePasswordTF.setTooltip("Enter retype New Password");
	    userNameTF.setPlaceholder("Enter The User Name");
	    userNameTF.setTooltip("Enter The User Name");
	    
		var problemLayout = new sap.ui.commons.layout.MatrixLayout({

		layoutFixed : true,
		width : '100%',
		columns : 5,
		widths : [ '100px', '180px', '200px', '200px', '100px' ]
	});
	
	
	problemLayout.createRow(oCell);
			return problemLayout;
		 
		  }
	
      });
