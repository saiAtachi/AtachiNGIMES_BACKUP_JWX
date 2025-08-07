



sap.ui.jsview("com.atachi.base.shopfloor.OnlineDocuments", {

	/**
	 * Specifies the Controller belonging to this View. In the case that it is
	 * not implemented, or that "null" is returned, this View does not have a
	 * Controller.
	 * 
	 * @memberOf reportproblem.login
	 */
	getControllerName : function() {
		return "com.atachi.base.shopfloor.OnlineDocuments";
	},

	/**
	 * Is initially called once after the Controller has been instantiated. It
	 * is the place where the UI is constructed. Since the Controller is given
	 * to this method, its event handlers can be attached right away.
	 * 
	 * @memberOf reportproblem.login
	 */
	createContent : function(oController) {
		
		// All variables declaration -- begin
		//Load current Page
		
				
		var searchLabel = new sap.ui.commons.Label({
			text : "Search By File Name:",
			
		});
		
		var OnlineDocumentsLayout = new sap.ui.commons.layout.MatrixLayout({
			
			layoutFixed : true,
			width : '1110px',
			columns : 5,
			widths : [ '200px', '200px', '210px','150px','350px']
		});
		
		var OnlineDocumentsMainLayout = new sap.ui.commons.layout.MatrixLayout({
		      layoutFixed: true, width: '1300px', columns: 2,
		      widths: ['170px', '1130px']});
		
		
		var returnedID="The Value Is Empty";
		var attData = '';
		var attchArr = [];
		var slctdFileName = null;
		var slctdFileType = null;   
		var slctdId = null;
		var entityCombo = null;
		var entityComboTemplate = null;
		var weburl = null;
		var refreshtoken = "AQABAAAAAADRNYRQ3dhRSrm-4K-adpCJ-9AHqclfp6-r2SSI8c4P1KGQt4jRV8yfkAeIp7seeAE3SeVgFHjXtHg0JT1YOZ9lsA7ydtmz7-VhkFmWrnzDjukIi03SxexWzT4v_JELQY9Mo9bxbWxgMVSjoAuTG05_GhfpeXn3OnQJM0Eg5Zc5r0i7ABBDtMwnuMq5JQOSug0-QJwWMazmFcCpM_UUOz1yRbFog81kRShjn2gLejLk3nGsBlKMql9yr1hca4qw_jI5TrFfR7JbQ4rdceLF56zyEWs4mN0GyP_AlJgNKW_MBhg37Tv1zh93K5JkhrJtolt1heFnScinJcUXrLUri3xH53oZbDuuZH0CmrDw8H5gLljZOjTiCSiCh9QOO_4M_lLi1tExLrRCJ81_czs4-2VHX9rVA5cjXgjV_gHv63bMq_TfOVn2e4nOZtDOcgXVZuYD-rl8DbTICBYVpu4P0UPcIXJF61Hyg1pU4_BDyzVp30ICXjV4Ebm8frxIm7Xb2HB8rWRMIGfZEHK9HPEpRNklU2BdcYEbQUbG2lwbUTCbOE4--mle_nGplisgD-kGQQ6u26360RT4fW--A0RbesADhI7MfrtEmrP9_qbjcEwvBrQIaPKEmOX-UdUZqQeaSxzwKmNrZgzexNzsfbDAZorgoLJpt0hOPA4b45LkUEvfNZ4Gdw0KkP-NFJqURvP33fOT-fKcjZQxeo4PWx-22VptIAA";
		var docitemid  = null;
		var onlinedocumentsnodecontrol = null;
		var selectedfoldernode = null;
		var Shareduserid = null;
		var SharedFolderItemId = null;
		var slcnodeparentid    = null;
		var historydocid       = null;
		var slcfolderid        = null;
		var envelopeid         = null;
		var documentname       =null;
		var signrequestedfrom  =null;
		var MoveCopyParentonlinedocumentsnodecontrol = null;
		var MoveCopyParentSlcdfolder = null;

		var windowpath = window.location.pathname;
		var rootPackagename= windowpath.split("/")[1];
		
		var parentrootitemid = null;
		var parentchildrootitemid = null;
		var oSearch = null;
		var CopyMoveFileExistsFlag = false;
		var accesstokensuccess = false;
		var busytimer = false;
		
	    
		var accesstoken = "";
		var slctddownloadurl = null;
		var requrl = "https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me";  
		var oFileUploader = null;
		var otablebinding = null;
		var quotamemoryremaining = null;
		var SignDocFolderItemId = null;
		
		
		var dashboardhtml = new sap.ui.core.HTML({
			
	
		});

		
		DataType = new sap.ui.commons.Label({
			text : "Type:",
			required : true,
			labelFor : "DataTypeCombo"
		});
		
		var dashboardlayout = new sap.ui.commons.layout.MatrixLayout({
			layoutFixed : true,
			columns : 1
			
		});


		var odashboardCell = new sap.ui.commons.layout.MatrixLayoutCell();
		odashboardCell.setColSpan(2);
		
		var dashboardlabel = new sap.ui.commons.Label({
			text : "Overall Document History:",
			required : false
		});
		
		DataTypeCombo = new sap.ui.commons.DropdownBox({
			
			tooltip : "Select Type",
			editable : true	
		});
		
		DataTypeCombo.addItem(new sap.ui.core.ListItem({
            text : "Folder"
        })
		);
		DataTypeCombo.addItem(new sap.ui.core.ListItem({
            text : "File"
        })
		);
		
		DataTypeCombo.attachChange(function(){
			if(DataTypeCombo.getValue()=="File")
				FileTypeCombo.setEnabled(true);
			else
				FileTypeCombo.setEnabled(false);
			}
		);
		
		FileType = new sap.ui.commons.Label({
			text : "File Type:",
			required : true,
			labelFor : "FileTypeCombo"
		});
		 var FileTypeCore = sap.ui.getCore().byId("FileDropDown")
	        if (FileTypeCore != "undefined"&& FileTypeCore != null)
	        	FileTypeCore.destroy();
		
		FileTypeCombo = new sap.ui.commons.DropdownBox("FileDropDown",{
			
			tooltip : "Select Type",
			editable : true,
			items: [new sap.ui.core.ListItem({text: "Word", key: "01CMTNNKY2EONZKM6LBBDIJVODKELFTIXS"}),
			        new sap.ui.core.ListItem({text: "Excel", key: "01CMTNNK5SE6QUVRHEGNEZKB2PNSOEYTMU"}),
			        new sap.ui.core.ListItem({text: "PowerPoint", key: "01CMTNNK3NEBWQLLMXHVF2Y4JM3DQSXUYX"})],
			enabled:false,
			change:function(oEvent)
			{
				var oFileDropdown = sap.ui.getCore().getControl("FileDropDown");
				console.log(oFileDropdown.getSelectedKey());
			}
		}
		);
		
		EmailTFlabel = new sap.ui.commons.Label({
			text : "Enter EmailId:",
			labelFor : "EmailTF",
			required : true
		}); 
		
		EmailTF = new sap.ui.commons.TextField({
			tooltip : 'Please Enter Email Id'
		});
		
		RecepientEmailLabel = new sap.ui.commons.Label({
			text : "Recepient's Email:",
			labelFor : "RecepientEmailTF",
			required : true
		});
		
		RecepientEmailTF = new sap.ui.commons.TextField({
			tooltip : 'Please Enter Email',
		});
		
		
		RecepientNameLabel = new sap.ui.commons.Label({
			text : "Recepient's Name:",
			labelFor : "RecepientNameTF",
			required : true
		});
		
		RecepientNameTF = new sap.ui.commons.TextField({
			tooltip : 'Please Enter Recepient Name',
			/*change: function(){
				if(OnlineDocTF.getValue().trim()!=null && OnlineDocTF.getValue().trim()!='' && OnlineDocTF.getValue().trim()!=undefined){
					OnlineDocTF.setValueState(sap.ui.core.ValueState.Success);
				}
			}*/
		});
		
		Esignaturebutton = new sap.ui.commons.Button({
			text : "Request for signature",
			//enabled: false,
			style : sap.ui.commons.ButtonStyle.Accept,
			press : function(){			
				if(RecepientEmailTF.getValue()==""){
					//RecepientEmailTF.setValueState(sap.ui.core.ValueState.Error);
					mbox("ERROR","Email Id","Please enter Email Id");
				}
				else if(RecepientNameTF.getValue()==""){
					//RecepientNameTF.setValueState(sap.ui.core.ValueState.Error);
					mbox("ERROR","Recepient's Name","Please enter Recepient's Name");
				}else if(slctddownloadurl==null || slctddownloadurl==""||slctddownloadurl==undefined){
					mbox("ERROR","Information","Please Select a File");
				}
				else if(!RecepientEmailTF.getValue().match(ValidationRegex.ATA_204_EMAIL)){
					mbox("ERROR","Email Id","Please Enter Valid Email Id");
				}
				else if(!RecepientNameTF.getValue().trim().match(ValidationRegex.ATA_203_ALPHABETS))
					{
						mbox("ERROR","Recepient's Name",ValidationMessages.ATA_0010_ALPHABETS);
						RecepientNameTF.setValue("")
					}
					
			
				else{
					RequestforSign()
					DataTypeDialog.close()
					
					}
				
					
			}
		})
					
		
		var DataTypeDialogLayout = new sap.ui.commons.layout.MatrixLayout({
			layoutFixed : true,
			width : '490px',
			columns : 3,
			widths : [ '150px', '160px', '180px' ]
		});
		
		var DocumentHistoryTable = new sap.ui.table.DataTable({
			title : "Document History",
			visibleRowCount : 7,
			selectionMode : sap.ui.table.SelectionMode.Single,
			editable : true
		});
		
		var DocusignHistoryTable = new sap.ui.table.DataTable({
			title : "Docusign History",
			visibleRowCount : 7,
			selectionMode : sap.ui.table.SelectionMode.Single,
			editable : true
		});
		
		var oTextView = new sap.ui.commons.TextView({
			text : 'Drag files here to upload',
			tooltip : 'Drop Here',
			wrapping : false,
			width : '500px',
			//semanticColor: sap.ui.commons.TextViewColor.Positive,
			design: sap.ui.commons.TextViewDesign.H1
			});
		
		var documenthistoryCols = {
				"cols" : [
				      	{
							"ColumnName" : "DocumentId",
							"BindingAttribute" : "DocumentId",
							"width" : "120px"

						},
				{
					"ColumnName" : "DocumentName",
					"BindingAttribute" : "DocumentName",
					"width" : "120px"

				}, {
					"ColumnName" : "UserID",
					"BindingAttribute" : "UserID",
					"width" : "100px"

				}, {
					"ColumnName" : "Action",
					"BindingAttribute" : "Action",
					"width" : "100px"

				}, {
					"ColumnName" : "DateandTime",
					"BindingAttribute" : "DateandTime",
					"width" : "100px"

				}]
			};
		
		var documentSignhistoryCols = {
				"cols" : [
				      	{
							"ColumnName" : "DocumentName",
							"BindingAttribute" : "DocumentName",
							"width" : "120px"

						},
				{
					"ColumnName" : "DocusignEnvelopeId",
					"BindingAttribute" : "DocusignEnvelopeId",
					"width" : "120px"

				}, {
					"ColumnName" : "SignatureRequestedfrom",
					"BindingAttribute" : "SignatureRequestedfrom",
					"width" : "100px"

				}, {
					"ColumnName" : "SignatureRequesteddate",
					"BindingAttribute" : "SignatureRequesteddate",
					"width" : "100px"

				}
				]
			};
		
		var DataTypeDialog = new sap.ui.commons.Dialog();
		DataTypeDialog.setKeepInWindow(true);
		DataTypeDialog.setWidth("500px");
		DataTypeDialog.setHeight("300px");
		
		var folderMoveCopyDialog = new sap.ui.commons.Dialog(
				{
					closed: function(oControlEvent)
					{
						
							onlinedocumentsnodecontrol = sap.ui.getCore().byId(MoveCopyParentonlinedocumentsnodecontrol)
							console.log('onlinedocumentsnodecontrolclose',onlinedocumentsnodecontrol)
							onlinedocumentsnodecontrol.fireSelected();
					}
						
				});
		folderMoveCopyDialog.setKeepInWindow(true);
		folderMoveCopyDialog.setWidth("500px");
		folderMoveCopyDialog.setHeight("300px");
		
		
		Viewbutton = new sap.ui.commons.Button({
			text : "View",
			enabled: false,
			style : sap.ui.commons.ButtonStyle.Accept,
			width :'92px',
			press : function(){
				if(attachTable.getSelectedIndex()>-1)
				{
					
					getaccesstoken()
					createdocumetlink(slctdId,"view")
					AddHistory(slctdId,slctdFileName,sessionUserId,"View")
					buttonrefresh()
					//download();
					
					//download(slctddownloadurl, slctdFileName, "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
				}	
					
				
			}
			
		})
		
		Editbutton = new sap.ui.commons.Button({
			text : "Edit",
			enabled: false,
			style : sap.ui.commons.ButtonStyle.Accept,
			width :'92px',
			press : function(){
				if(attachTable.getSelectedIndex()>-1)
				{
					getaccesstoken()
					createdocumetlink(slctdId,"edit")
					AddHistory(slctdId,slctdFileName,sessionUserId,"Edit")
					buttonrefresh()
				}	
					
			}
		})
		Sharebutton = new sap.ui.commons.Button({
			text : "Share",
			enabled: false,
			style : sap.ui.commons.ButtonStyle.Accept,
			width :'92px',
			press : function(){
				if(attachTable.getSelectedIndex()>-1)
				{
					ShareDialogOpen()
					
				}	
					
			}
		})
		Downloadbutton = new sap.ui.commons.Button({
			text : "Download",
			enabled: false,
			style : sap.ui.commons.ButtonStyle.Accept,
			width :'92px',
			press : function(){
				if(attachTable.getSelectedIndex()>-1)
				{
					window.open(slctddownloadurl)
					AddHistory(slctdId,slctdFileName,sessionUserId,"Download")
					buttonrefresh()
					
				}	
					
			}
		})
		
		historybutton = new sap.ui.commons.Button({
			text : "History",
			enabled: false,
			style : sap.ui.commons.ButtonStyle.Accept,
			width :'92px',
			press : function(){
				if(attachTable.getSelectedIndex()>-1)
				{
					addDocumentHistory()
				}	
					
			}
		})
		
		Collaborationbutton = new sap.ui.commons.Button({
			text : "Collaboration",
			enabled: false,
			style : sap.ui.commons.ButtonStyle.Accept,
			width :'92px',
			press : function(){			
					PermissionsDialogOpen()
					buttonrefresh()	
					
			}
		})
		
		Signbutton = new sap.ui.commons.Button({
			text : "Req.Sign",
			enabled: false,
			style : sap.ui.commons.ButtonStyle.Accept,
			width :'92px',
			press : function(){			
					SignDocDialogOpen()
					buttonrefresh()	
					
			}
		})
		
		Movebutton = new sap.ui.commons.Button({
			text : "Move To",
			enabled: false,
			style : sap.ui.commons.ButtonStyle.Accept,
			width :'92px',
			press : function(){
				if(attachTable.getSelectedIndex()>-1)
				{
					// Initailize  Move or Copy the File flag
					CopyMoveFileExistsFlag = false;
					// Variable to know the file Selected folder
					MoveCopyParentonlinedocumentsnodecontrol = onlinedocumentsnodecontrol.sId
					console.log('MoveCopyParentonlinedocumentsnodecontrol',onlinedocumentsnodecontrol)
					console.log('parentchildrootitemid',parentchildrootitemid)
					MoveDialogOpen()
					buttonrefresh()
				}	
					
			}
		})
		
		MoveSubmitbutton = new sap.ui.commons.Button({
			text : "Move",
			enabled: true,
			style : sap.ui.commons.ButtonStyle.Accept,
			width :'92px',
			press : function(){
				if(selectedfoldernode!="Sharedwithme" &&selectedfoldernode!="SignDocuments" )
					{
					  if(MoveCopyParentonlinedocumentsnodecontrol != onlinedocumentsnodecontrol.sId.split("-Clone")[0])
						  {
						    MoveFileToFolder()
							buttonrefresh()
							onlinedocumentsnodecontrol = sap.ui.getCore().byId(MoveCopyParentonlinedocumentsnodecontrol)
							folderMoveCopyDialog.close()
						
							console.log('onlinedocumentsnodecontrol',onlinedocumentsnodecontrol)
						    console.log('parentchildrootitemid',parentchildrootitemid)
						      
						  }
						
					  else
						  mbox("ERROR","Information","Already file in Current Folder,Select different folder");

					
					}
				else
					{
						mbox("ERROR","Information","You Can't able to Move,Select different folder");
					}
					
					
					
			}
		})
		
		Copybutton = new sap.ui.commons.Button({
			text : "Copy To",
			enabled: false,
			style : sap.ui.commons.ButtonStyle.Accept,
			width :'92px',
			press : function(){
				if(attachTable.getSelectedIndex()>-1)
				{
					// Initailize  Move or Copy the File flag
					CopyMoveFileExistsFlag = false;
					// Variable to know the file Selected folder
					MoveCopyParentonlinedocumentsnodecontrol = onlinedocumentsnodecontrol.sId
					console.log('MoveCopyParentonlinedocumentsnodecontrol',MoveCopyParentonlinedocumentsnodecontrol)
					CopyDialogOpen()
					buttonrefresh()
					
				}	
					
			}
		})
		
		CopySubmitbutton = new sap.ui.commons.Button({
			text : "Copy",
			enabled: true,
			style : sap.ui.commons.ButtonStyle.Accept,
			width :'92px',
			press : function(){
				if(selectedfoldernode!="Sharedwithme"&&selectedfoldernode!="SignDocuments")
				{
					console.log('onlinedocumentsnodecontrol',onlinedocumentsnodecontrol)
					if(MoveCopyParentonlinedocumentsnodecontrol != onlinedocumentsnodecontrol.sId.split("-Clone")[0])
						{
						 CopyFileToFolder() 
						 buttonrefresh()
						 onlinedocumentsnodecontrol = sap.ui.getCore().byId(MoveCopyParentonlinedocumentsnodecontrol)
						 folderMoveCopyDialog.close()
						     
						}
					else
						  mbox("ERROR","Information","Already file in Current Folder,Select different folder");
					
					
				}	
				else
				{
					mbox("ERROR","Information","You Can't able to Copy,Select different folder");
				}
					
			}
		})
		
		CollaborationSubmitbutton = new sap.ui.commons.Button({
			text : "Submit",
			enabled: true,
			style : sap.ui.commons.ButtonStyle.Accept,
			width :'92px',
			press : function(){
				if(selectedfoldernode!="Sharedwithme"&&selectedfoldernode!="SignDocuments")
				{
					AddDMSCollaborator()
					buttonrefresh()
					DataTypeDialog.close()
					
				}	
				else
				{
					mbox("ERROR","Information","You Can't able to Collaborate,Select different folder");
				}
					
			}
		})
		
		var viewCheckbox = new sap.ui.commons.CheckBox(
				{
					text:"View"
				}
				
		)
		
		var UploadCheckbox = new sap.ui.commons.CheckBox(
				{
					text:"Upload"
				}
				
		)
		
		var downloadCheckbox = new sap.ui.commons.CheckBox(
				{
					text:"Download"
				}
				
		)
		
		StatusLabel = new sap.ui.commons.Label({
			text : "Status:",
			
		});
		
		StatussetLabel = new sap.ui.commons.Label({
			
		});
		
		SavesetLabel = new sap.ui.commons.Label({
			
		});
		
		ViewSignedDocButton = new sap.ui.commons.Button({
			text : "Save Document",
			enabled: false,
			style : sap.ui.commons.ButtonStyle.Accept,
			press : function(){ 
				//getBase64($('input[type=file]')[0].files[0])
					callOnedriveupload(envelopeid)
				
				
			}
		});
		
		var OnlineAttachmentLayout = new sap.ui.commons.layout.MatrixLayout({
			
			layoutFixed : true,
			width : '1100px',
			columns : 11,
			widths : ['100px', '100px', '100px', '100px','100px', '100px','100px','100px','100px','100px','100px']
		});
		
		OnlineAttachmentCell = new sap.ui.commons.layout.MatrixLayoutCell();
		OnlineAttachmentCell.setColSpan(9);
		
		 var uploadLabel = new sap.ui.commons.Label({
				text : "Upload:"
			});
		 var FileAttachLabel = new sap.ui.commons.Label({
				text : "Files Attached:"
			});
		
			/*
			oFileUploader = new sap.ui.commons.FileUploader("OnlineDocfileUploaderId",
                 {
                        name : "ppt",
                        maximumFileSize : 100,
                        //mimeType : "image,pdf,video/mp4,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword",
						fileType : "doc,docx,xls,xlsx,ppt,pptx,pdf",
                        uploadOnChange : false,
                        multiple : true,

                        
                        fileSizeExceed : function(oEvent) {
                              var sName = oEvent
                                            .getParameter("fileName");
                               var fSize = oEvent
                                            .getParameter("fileSize");
                              var fLimit = oFileUploader
                                            .getMaximumFileSize();
                               sap.ui.commons.MessageBox
                                            .show(
                                                          "File: "
                                                                        + sName
                                                                        + " is of size "
                                                                        + fSize
                                                                        + " MB which exceeds the file size limit of "
                                                                        + fLimit
                                                                        + " MB.",
                                                          "ERROR",
                                                          "File size exceeded");
                        },
                        change : function(oEvent) {
                            isFileSelected = true;
                            var fileuploadId = oEvent.getSource().getId();
                            console.log('fileuploadId',fileuploadId);
                            fileuploadId.click();
                            oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter(
                    				{
                    					name : "sessionUserId",
                    					value : sessionUserId
                    				}));
                            uploadButton.setEnabled(true);
                            //console.log('jquerylength',$('input[type=file]')[0].files.length)
                            //console.log('jqueryid',$('input[type=file]')[0].id)
                            
                      },
                        typeMissmatch : function(oEvent) {
                              // fileData =
                              // oEvent.getParameter("fileName");
                              var sName = oEvent
                                            .getParameter("fileName");
                              var sType = oEvent
                                            .getParameter("fileType");
                              var sMimeType = oFileUploader
                                            .getMimeType();
                              if (!sMimeType) {
                                     sMimeType = oFileUploader
                                                   .getFileType();
                              }
                               sap.ui.commons.MessageBox
                                            .show(
                                                          "File: "
                                                                        + sName
                                                                        + " is of type "
                                                                        + sType
                                                                        + " .Allowed types are: "
                                                                        + sMimeType
                                                                        + ".",
                                                          "ERROR",
                                                          "Wrong File type");
                        },

                 });
		
		
		
		*/
		
		
		OnlineDocName = new sap.ui.commons.Label({
			text : "Name:",
			labelFor : "OnlineDocTF",
			required : true
		});
		
		OnlineDocTF = new sap.ui.commons.TextField({
			tooltip : 'Please Enter Your New Document Name Here.',
			change: function(){
				if(OnlineDocTF.getValue().trim()!=null && OnlineDocTF.getValue().trim()!='' && OnlineDocTF.getValue().trim()!=undefined){
					OnlineDocTF.setValueState(sap.ui.core.ValueState.Success);
				}
			}
		});
		
		Newbutton = new sap.ui.commons.Button({
			text : "New",
			enabled: true,
			style : sap.ui.commons.ButtonStyle.Accept,
			width :'92px',
			press : function(){	
				DialogOpen()
				
			}

		});
		
		createbutton = new sap.ui.commons.Button({
			text : "Submit",
			enabled: true,
			style : sap.ui.commons.ButtonStyle.Accept,
			press : function(){
			if(OnlineDocTF.getValue().trim()!=null && OnlineDocTF.getValue().trim()!='' && DataTypeCombo.getValue()=="File" )
			{
				 if (!OnlineDocTF.getValue().trim()
						.match(ValidationRegex.ATA_203_ALPHABETS))
					 {
					 	mbox(
								"ERROR",
								"Information",
								ValidationMessages.ATA_0010_ALPHABETS);
					 	OnlineDocTF.setValue("");
					   
					 }
					
				 else
					 {
					 	getaccesstoken()
						createdoconline()
						getUploadeddoc()
						DataTypeDialog.close()
						attachTable.setSelectedIndex(-1);
					    
					 }
					
				
			}
			else if(OnlineDocTF.getValue().trim()!=null && OnlineDocTF.getValue().trim()!='' && DataTypeCombo.getValue()=="Folder")
				{
					if (!OnlineDocTF.getValue().trim()
						.match(ValidationRegex.ATA_203_ALPHABETS))
					 {
					 	mbox(
								"ERROR",
								"Information",
								ValidationMessages.ATA_0010_ALPHABETS);
					 	OnlineDocTF.setValue("");
					   
					 }
					else
						{
							Createchildfolderparentrootidfolder()
							getUploadeddoc()
							OnlineDocTF.setValue("")
							DataTypeDialog.close()
							attachTable.setSelectedIndex(-1);
						}
					
				}
			else
				{  
				if(DataTypeCombo.getValue()=="File")					
					mbox("ERROR","Information","Enter the New Documents Name");
				else
					mbox("ERROR","Information","Enter the New Folder Name");
				
				}
				
				
			}

		});
		
		SentSharebutton = new sap.ui.commons.Button({
			text : "Submit",
			enabled: true,
			style : sap.ui.commons.ButtonStyle.Accept,
			press : function(){			
				
				if(attachTable.getSelectedIndex()>-1)
				{
				  if(EmailTF.getValue() !=""&&EmailTF.getValue() !=null)
					  {
					  	GetSharedUserID()					
						//shareLink(slctdId)
						buttonrefresh()
						DataTypeDialog.close()
					  
					  }
				  else
					  mbox("ERROR","Email Id","Enter the Email Id")
					
				}
				
			}

		});
		
		Refreshbutton = new sap.ui.commons.Button({
			text : "Refresh",
			enabled: true,
			style : sap.ui.commons.ButtonStyle.Accept,
			press : function(){
				getaccesstoken()
				getUploadeddoc()
				buttonrefresh()
				
			}
		
		});
		
		deletebutton = new sap.ui.commons.Button({
			text : "Delete",
			enabled: false,
			style : sap.ui.commons.ButtonStyle.Accept,
			width :'92px',
			press : function(){
			
			if(attachTable.getSelectedIndex()>-1)	
				sap.ui.commons.MessageBox.confirm("Do you want to delete the file?", fnCallbackConfirm, "Confirmation");
			else
				sap.ui.commons.MessageBox.confirm("Do you want to delete the folder?", fnCallbackConfirm, "Confirmation");
				
				buttonrefresh()
				
				//DeleteFolder()
				//getUploadeddoc()
			}

		});
		
		// this function is use to search result.

		oSearch = new sap.ui.commons.SearchField({
			enableListSuggest : false,
			enableClear : true,
			startSuggestion : 0,
			search : function(oEvent) {

				var filterValue = oEvent.getParameter("query");
				if (filterValue != "") {
					var filters = [];
					if (filterValue && filterValue.length > 0) {
						var filter = new sap.ui.model.Filter("FileName", sap.ui.model.FilterOperator.Contains, filterValue);				
					filters.push(filter);
					}
					var binding = attachTable.getBinding("rows");
					console.log('binding',binding);
        			binding.filter(filters);

				} else {
					var filters = [];
					if (filterValue && filterValue.length > 0) {
						var filter = new sap.ui.model.Filter("FileName", sap.ui.model.FilterOperator.Contains, "");				
					filters.push(filter);
					}
					var binding = attachTable.getBinding("rows");
					console.log('binding',binding);
        			binding.filter(filters);
					//getUploadeddoc();
				}

			},

			suggest : function(oEvent) {

				var filterValue = oEvent.getParameter("value");
				if (filterValue != "") {
					var filters = [];
					if (filterValue && filterValue.length > 0) {
						var filter = new sap.ui.model.Filter("FileName", sap.ui.model.FilterOperator.Contains, filterValue);				
					filters.push(filter);
					}
					var binding = attachTable.getBinding("rows");
					console.log('binding',binding);
        			binding.filter(filters);
					
				} else {
					var filters = [];
					if (filterValue && filterValue.length > 0) {
						var filter = new sap.ui.model.Filter("FileName", sap.ui.model.FilterOperator.Contains, "");				
					filters.push(filter);
					}
					var binding = attachTable.getBinding("rows");
					console.log('binding',binding);
        			binding.filter(filters);
					//getUploadeddoc();
				}
			}
		});
		
		
		 var uploadButton = new sap.ui.commons.Button(
                 {
         			text : "Upload",
         			enabled: true,
         			style : sap.ui.commons.ButtonStyle.Accept,
         			width :'92px',
         			press : function(){
         				getaccesstoken();
         				getquotamemorydata();
         				var uploadfile = document.createElement("INPUT");
    					uploadfile.setAttribute("type", "file");
    					//uploadfile.setAttribute("accept","pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/vnd.ms-powerpointtd,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    					uploadfile.multiple = true;
    					uploadfile.onchange = function() {uploadfiledoc(uploadfile.files);};
    					uploadfile.click();
         				//console.log('jquery',$('input[type=file]')[0].files[0])
         				
         			

         			}

         		});
		 
	try{
		
		
		 
		 function uploadfiledoc(files)
		 {
			
			
			for(var f=0;f<files.length;f++)
  			{ 
			 //if(files[f].type == "application/pdf" || files[f].type =="application/vnd.openxmlformats-officedocument.wordprocessingml.document" || files[f].type =="application/msword" || files[f].type =="application/vnd.openxmlformats-officedocument.presentationml.presentation" || files[f].type =="application/vnd.ms-powerpointtd" || files[f].type =="application/vnd.ms-excel" || files[f].type == "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||files[f].type =="application/zip"||files[f].type =="application/x-zip-compressed"||files[f].type =="multipart/x-zip"||files[f].type =="multipart/x-zip" ) 
			  //{	
				 var filesize = files[f].size 
  				
				if(quotamemoryremaining > filesize )
					{
					
					
  				// Upload the Data to Onedrive Account
  				/*
  				var control = sap.ui.getCore().byId("fileUploaderId");
  				var controlfile = window.document.getElementById("fileUploaderId-fu_form")[2];
  				files = controlfile.files
  				var Elements = controlfile.elements;
  				console.log('files',files);
  				console.log('control',control);
  				console.log('controlfile',controlfile);
  				console.log('Elements',Elements);
  				*/        				
  				
  				console.log("file name issssssssss"+files[f].name);
  				var filename = files[f].name
  				var uploadUrl = "https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/items"+"('"+parentchildrootitemid+"')"+":/"+filename+":/content"
  				//var uploadUrl = "https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/items"+"('"+parentchildrootitemid+"')"+":/"+"Moulding_SOP.docx"+":/content"
  				//var uploadUrl = "https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/items('01CMTNNK4GS5WIZ27STFB2UP3LYIVY6Y5Q')/children"
  			        		               
  		               var headers = { 
    						     Authorization: 'Bearer '+accesstoken 
    						    //"content-length": buffer.byteLength,
    						    


    				 }; 
  		           //****** Upload the file to cloud drive
  		               $.ajax({ 
     					    url: uploadUrl, 
     					     headers: headers, 
     					     type: 'PUT',          					     
     					     processData: false,
     					     contentType: false,
     					     async:false,
     					     data: files[f],
     					     success : function(data) {
     					    	 var uploaddocid = data.id;
         						 var uploaddocname = data.name;
         						 AddHistory(uploaddocid,uploaddocname,sessionUserId,"Upload")
         					     
         					     
     					    	 
     					     },
     					     error : function(response) {
          						console.log("UploadRequest Failed==>",response);
          						
      							}
     					  
     					 })
     					 /*
     					 .complete(function ( data ) {
     						 var uploaddocid = data.id;
     						 var uploaddocname = data.name;
     						 AddHistory(uploaddocid,uploaddocname,sessionUserId,"Upload")
     					     // Log the JSON response to prove this worked 
     					     console.log(data.responseText); 
     					    
     				 });  
  		           */
					}
				else
				{
				   var remainingspace = filesize-quotamemoryremaining
				   mbox("ERROR","Information","Available Space "+remainingspace)
				}
			  //}
				 /*
				else
					{
					   
					   mbox("ERROR","Information","File Type "+files[f].type+" is not allowed")
					}
					*/
				}
  				getUploadeddoc()
  			
	              	
			 
			 
		 }
		 
		 // Upload the file to Sign Document Folder
		 function uploadfiledocsignfolder(files)
		 {
			 
			 	 var filename=documentname;	
		     	
			     var nameofdoc=filename.split(".");
	     		 var finalnameofdoc=nameofdoc[0];
			     	
			     	//signrequestedfrom
			     	
			     	console.log("signrequestedfrom isssssssss"+signrequestedfrom);
			     	
			     	//filename=filename+"signed.pdf"
			     	finalnameofdoc=finalnameofdoc+"SignedBy"+signrequestedfrom+".pdf"
	  				var uploadUrl = "https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/items"+"('"+SignDocFolderItemId+"')"+":/"+finalnameofdoc+":/content"
	  				//var uploadUrl = "https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/items"+"('"+parentchildrootitemid+"')"+":/"+"Moulding_SOP.docx"+":/content"
	  				//var uploadUrl = "https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/items('01CMTNNK4GS5WIZ27STFB2UP3LYIVY6Y5Q')/children"
	  			        		               
	  		               var headers = { 
	    						     Authorization: 'Bearer '+accesstoken 
	    						    //"content-length": buffer.byteLength,
	    						    


	    				 }; 
	  		           //****** Upload the file to cloud drive
	  		               $.ajax({ 
	     					    url: uploadUrl, 
	     					     headers: headers, 
	     					     type: 'PUT',          					     
	     					     processData: false,
	     					     contentType: false,
	     					     async:false,
	     					     data: files,
	     					     success : function(data) {
	     					    	 var uploaddocid = data.id;
	         						 var uploaddocname = data.name;
	         						 AddHistory(uploaddocid,uploaddocname,sessionUserId,"Upload")
    	 
	     					     },
	     					     error : function(response) {
	          						console.log("UploadRequest Failed==>",response);
	          						
	      							}
	     					  
	     					 })

	  				getUploadeddoc()
			 
			 
		 }
		 
		// Get Shared UserID 
			function GetSharedUserID()
			{

				
				var email=EmailTF.getValue()
	                         
	                         
	                          var viewData = {};
	                    	  viewData.EntityName = "ApplicationUser";
	                    	  viewData.Condition  = [{ColumnName : "EmailId",Value :email}];
	                    	  viewData.Projection = {UserId:true};
	                    	  viewData.schemaName = schemaPackName;
	                    	  viewData.cdsName = cdsName;
	                    		$.ajax({
	            					type : "POST",
	            					url : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",

	            					contentType : "application/json",
	            					data : JSON.stringify(viewData),
	            					dataType : "json",
	            					async:false,

	            					success : function(response) {
	            						if(response.length>0){
	            							userid=response[0].UserId
	            							Shareduserid = userid;
	            							SearchSharedrootitemFileData()
	            							shareLink(slctdId);
	            							AddHistory(slctdId,slctdFileName,Shareduserid,"Share")
	            							
	            						}else{
	            							var Data = {};
	            	                    	  Data.EntityName = "ExternalUser";
	            	                    	  Data.Condition  = [{ColumnName : "EmailId",Value :email}];
	            	                    	  Data.Projection = {UserId:true};
	            	                    	  Data.schemaName = schemaPackName;
	            	                    	  Data.cdsName = cdsName;
	            	                    		$.ajax({
	            	            					type : "POST",
	            	            					url : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
	            	            					contentType : "application/json",
	            	            					data : JSON.stringify(Data),
	            	            					dataType : "json",
	            	            					async:false,
	            	            					success : function(response) {
	            	            						if(response.length>0){
	            	            							userid=response[0].UserId
	            	            							
	            	            						}else{
	            	            							
	            	            							mbox("ERROR","Information","Invalid EmailID");
	            	            							EmailTF.setValue("");
	            	            						}
	            	            						
	            	            					},error : function(response) {
	            	            						console.log("Request Failed==>",response);
	            	            						
	            	        							}

	            	                        });
	            							
	            						}
	            						
	            					},error : function(response) {
	            						console.log("Request Failed==>",response);
	            						
	        							}

	                        });

	      
			
				
			
			
			
			
			
			}
		 
		//to share link
			function shareLink(id)
			{
				
				var linkid = "('"+id+"')"
				var linkurl = requrl+"/drive/items"+linkid+"/action.createLink"
				console.log('linkurl',linkurl)
				
				var postdata = {type:"view",scope:'anonymous'} 
				var headers = {Authorization:"bearer "+accesstoken,'Access-Control-Allow-Methods':'POST, PUT, DELETE, GET, OPTIONS','Access-Control-Allow-Origin':'*','Access-Control-Request-Method':'*','Access-Control-Allow-Credentials': true,'Access-Control-Allow-Headers':'Origin, X-Requested-With, Content-Type, Accept, Authorization'}
				$.ajax(
						{
							type : "POST",
							url : linkurl,
							headers:headers,
							contentType:"application/json",
							data:JSON.stringify(postdata),
							crossDomain: true,
							async:false,
							beforeSend : function(data) {
								
								//sap.ui.core.BusyIndicator.show(0);},complete : function(data) {
								sap.ui.core.BusyIndicator.hide();},success : function(data) {
									
		  						    console.log('createdocumetlink',data);
		  						  var sOption="toolbar=0,titlebar=0,location=0,directories=0,menubar=0,";
		  					      	sOption+="scrollbars=yes,width=1000,height=800,left=25,top=25";
		  					       var weburl = data.link.webUrl;
		  					       console.log("view url isssssss"+weburl);
		  					     
		  					       	var flag="post";
		  					      
		  					      var arr1=weburl.split("?");
		  					    	var guestaccess=arr1[1];
		  					    	var token=guestaccess.split("&");
		  					    	var guestaccesstoken=token[0];
		  					    	
		  					    	var finalguest=guestaccesstoken.split("=");
		  					    	var finalguestaccesstoken=finalguest[1];
		  					    	console.log("finalguestaccesstoken isssssssss"+finalguestaccesstoken);
		  					    	var docid=token[1];
		  					    	
		  					    	var finaldoc=docid.split("=");
		  					    	
		  					    	var finaldocid=finaldoc[1];
		  					    	console.log("finaldocid isssssssss"+finaldocid);
		  					     	var body="";
		  					     	//console.log("body isssssssss"+body);
		  					       	var subject="Document URL";
		  					       var fromAddress="ngimes@atachisystems.com";
		  					       
		  					       var aUrl1 = 'https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/sendemail?';
		                          if(EmailTF.getValue()==""||EmailTF.getValue()==undefined){
		                          mbox("ERROR","Information","Please Enter Email Id");
		                          }
		  					       
		                          else{
		                        	  var uri="https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/maskURL?guestAccessToken="+finalguestaccesstoken+"&docid="+finaldocid+""
		  					       body="Please Find The Following URL"+"%0A"+"%0A";
		  					       
	                             aUrl1=aUrl1+"flag="+flag;
	                                   aUrl1=aUrl1+"&body="+body+encodeURIComponent(uri);
	                                   aUrl1=aUrl1+"&subject="+subject;
	                                   aUrl1=aUrl1+"&toAddresList="+EmailTF.getValue();
	                                   aUrl1=aUrl1+"&fromAddress="+fromAddress;
	                             
	                             console.log("passing url: "+aUrl1);
	                           $.ajax({
	                                   url : aUrl1,
	                                   type:"POST",
	                                   cache: false,
	                                   crossDomain: true,
	                                   async:false,
	                                   headers: { 
	                                       Accept : "text/plain; charset=utf-8",
	                                       "Content-Type": "text/plain; charset=utf-8",
	                                       "Access-Control-Allow-Origin": "*"
	                                   },
	                                   success : function(myTxt) {
	                                         console.log(myTxt);
	                                         alert(myTxt);
	                                         EmailTF.setValue("");
	                                   },
	                                   error : function(jqXHR, textStatus, errorThrown) {
	                                         if (jqXHR.responseText == undefined) {
	                                               console.log('undefined value from server');
	                                         } else {
	                                               console.log(jqXHR.responseText);
	                                         }
	                                   }
	                             });

		                          }
								},
				                  error : function(jqXHR, textStatus, errorThrown) {
				                        if (jqXHR.responseText == undefined) {
				                              console.log('undefined value from server');
				                        } else {

				                              console.log(jqXHR.responseText);
				                        }   
				                 }        
						}
						
				)
				
				
			} 
		
	    // Create Online Doc		
		function createdoconline()
		{
			var docdatatype = null;
			var oFileDropdown = sap.ui.getCore().getControl("FileDropDown");
			console.log(oFileDropdown.getSelectedKey());
			docitemid = oFileDropdown.getSelectedKey();
			var docname = OnlineDocTF.getValue()
			
            console.log('docname',docname)
            
            var doctype = oFileDropdown.getValue();
			console.log(doctype);
			
			if(doctype == "Word")
				docdatatype = ".docx"
			else if(doctype == "Excel")
				docdatatype = ".xlsx"				
			else
				docdatatype = ".pptx"
			
			var headers  = {'Access-Control-Allow-Origin':'*'};
			
			var createCORSRequest = function(method, url) {
				  var xhr = new XMLHttpRequest();
				  if ("withCredentials" in xhr) {
				    // Most browsers.
				    xhr.open(method, url, false);
				  } else if (typeof XDomainRequest != "undefined") {
				    // IE8 & IE9
				    xhr = new XDomainRequest();
				    xhr.open(method, url);
				    console.log('XDomainRequest')
				  } else {
				    // CORS not supported.
				    xhr = null;
				  }
				  return xhr;
				};

				//var url = requrl+"/drive/items('01CMTNNK3NEBWQLLMXHVF2Y4JM3DQSXUYX')/action.copy";
				var url = requrl+"/drive/items"+"('"+docitemid+"')"+"/action.copy";
			   	
			   console.log('url',url)	
				var method = 'POST';
				var xhr = createCORSRequest(method, url);

				xhr.onload = function() {
				  // Success code goes here.
					OnlineDocTF.setValue("")
					
				};

				xhr.onerror = function() {
				  // Error code goes here.
				};
               var Data = {
               		  parentReference: {
               			id: parentchildrootitemid},
               			    //path: '/drive/root:'},             			   
               			  
               			  name: docname+docdatatype
               			}            
              
			   xhr.setRequestHeader('Authorization', 'bearer '+accesstoken);
               xhr.setRequestHeader('Content-Type','application/json')
               xhr.setRequestHeader('Prefer','respond-async' )
               // xhr.setRequestHeader('Access-Control-Allow-Origin','*' )
               //xhr.setRequestHeader('content-type', 'application/json');
               //xhr.setRequestHeader('Access-Control-Allow-Headers','origin,content-type,accept' )
               //xhr.setRequestHeader('Origin','https://onedrive.live.com' )
               xhr.send(JSON.stringify(Data));
	
		}
		
		// Create Online Doc		
		function createshareddoconline()
		{
			var docdatatype = null;
			
			var shareddocitemid = slctdId;
			var docname = slctdFileName;
			
            console.log('docname',docname)
            
            console.log('SharedFolderItemId',SharedFolderItemId);
			
			
			
			var headers  = {'Access-Control-Allow-Origin':'*'};
			
			var createCORSRequest = function(method, url) {
				  var xhr = new XMLHttpRequest();
				  if ("withCredentials" in xhr) {
				    // Most browsers.
				    xhr.open(method, url, false);
				  } else if (typeof XDomainRequest != "undefined") {
				    // IE8 & IE9
				    xhr = new XDomainRequest();
				    xhr.open(method, url);
				    console.log('XDomainRequest')
				  } else {
				    // CORS not supported.
				    xhr = null;
				  }
				  return xhr;
				};

				//var url = requrl+"/drive/items('01CMTNNK3NEBWQLLMXHVF2Y4JM3DQSXUYX')/action.copy";
				var url = requrl+"/drive/items"+"('"+shareddocitemid+"')"+"/action.copy";
			   	
			   console.log('url',url)	
				var method = 'POST';
				var xhr = createCORSRequest(method, url);

				xhr.onload = function() {
				  // Success code goes here.
					OnlineDocTF.setValue("")
					
				};

				xhr.onerror = function() {
				  // Error code goes here.
				};
               var Data = {
               		  parentReference: {
               			id: SharedFolderItemId},
               			    //path: '/drive/root:'},             			   
               			  
               			  name: docname
               			}            
              
			   xhr.setRequestHeader('Authorization', 'bearer '+accesstoken);
               xhr.setRequestHeader('Content-Type','application/json')
               xhr.setRequestHeader('Prefer','respond-async' )
               // xhr.setRequestHeader('Access-Control-Allow-Origin','*' )
               //xhr.setRequestHeader('content-type', 'application/json');
               //xhr.setRequestHeader('Access-Control-Allow-Headers','origin,content-type,accept' )
               //xhr.setRequestHeader('Origin','https://onedrive.live.com' )
               xhr.send(JSON.stringify(Data));
	
		}

		function opendocumetlink(id)
		{
			var linkid = "('"+id+"')"
			var linkurl = requrl+"/drive/items"+linkid
			console.log('linkurl',linkurl)
			var headers = {Authorization:"bearer "+accesstoken}
			$.ajax(
					{
						type : "GET",
						url : linkurl,
						headers:headers,
						async:false,
						beforeSend : function(data) {
							//sap.ui.core.BusyIndicator.show(0);},complete : function(data) {
							sap.ui.core.BusyIndicator.hide();},success : function(data) {
								
								console.log('createdocumetlink',data);
								var weburl = data.link.webUrl;
								window.open(weburl,'_top')
								
							},
			                  error : function(jqXHR, textStatus, errorThrown) {
			                        if (jqXHR.responseText == undefined) {
			                              console.log('undefined value from server');
			                        } else {

			                              console.log(jqXHR.responseText);
			                        }   
			                 }        
					}
					
			)
			
			
		}
		function createdocumetlink(id,displaytype)
		{
			var linkid = "('"+id+"')"
			var linkurl = requrl+"/drive/items"+linkid+"/action.createLink"
			console.log('linkurl',linkurl)
			var postdata = {type:displaytype,scope:'anonymous'} 
			var headers = {Authorization:"bearer "+accesstoken,'Access-Control-Allow-Methods':'POST, PUT, DELETE, GET, OPTIONS','Access-Control-Allow-Origin':'*','Access-Control-Request-Method':'*','Access-Control-Allow-Credentials': true,'Access-Control-Allow-Headers':'Origin, X-Requested-With, Content-Type, Accept, Authorization'}
			$.ajax(
					{
						type : "POST",
						url : linkurl,
						headers:headers,
						contentType:"application/json",
						data:JSON.stringify(postdata),
						crossDomain: true,
						async:false,
						beforeSend : function(data) {
							
							//sap.ui.core.BusyIndicator.show(0);},complete : function(data) {
							sap.ui.core.BusyIndicator.hide();},success : function(data) {
								
	  						    console.log('createdocumetlink',data);
	  						  var sOption="toolbar=0,titlebar=0,location=0,directories=0,menubar=0,";
	  					      	sOption+="scrollbars=yes,width=1000,height=800,left=25,top=25";
	  					       var weburl = data.link.webUrl; 					    	   
	  					       	if(slctdFileName.indexOf(".pdf")>0)
	  					       		 OpendataViewpdf(weburl)
	  					       	 else
	  					       		 OpendataViewedit(weburl)
	  					       		 
	  					       		//window.open(weburl)
	  					      	//WordOnlineprintdoc=window.open(weburl,"NGIMES",sOption);
	  					       //WordOnlineprintdoc=window.open(weburl,'_blank');
	  					      	//WordOnlineprintdoc.window.location.href = "https://jwxb58cb6644.us1.hana.ondemand.com/TrainingPack/WebContent/ReportProblem.html"; 
	  						    		/*
	  						    	
	  						    		//window.open(weburl)
	  						    		//WordOnlineprintdoc.document.write("<!DOCTYPE html>");
	  						    		WordOnlineprintdoc.document.write("<html>");
	  						    		WordOnlineprintdoc.document.write("<head>");
	  						    		WordOnlineprintdoc.document.write("</head>");	 
	  						    		WordOnlineprintdoc.document.write("<body>");
	  						    		//WordOnlineprintdoc.document.write('<input type="button" id="btn" value="refresh" onclick="window.focus();window.print();window.close();script;"/>');
	  						    		//WordOnlineprintdoc.document.write("<div id = 'iframewrapper'>");
	  						    		//WordOnlineprintdoc.document.write("<iframe id = 'iframeResult' frameborder='0'>");  						    		
	  						    		//WordOnlineprintdoc.document.write("<div><a href='"+weburl+"' target='internal'>View</a></div>");	
	  						    		WordOnlineprintdoc.document.write("<iframe id= 'frame' style= 'border:0;position:fixed; top:0; left:0px; right:0px; bottom:0; width:100%; height:100%' frameborder='0' name='internal' >This is an embedded <a target='_blank' href='https://office.com'>Microsoft Office</a> document, powered by <a target='_blank' href='https://office.com/webapps'>Office Online</a>.</iframe>");
	  						    		WordOnlineprintdoc.document.write("<script>");
	  						    		WordOnlineprintdoc.document.write("document.getElementById('frame').src ='"+weburl+"' ");
	  						    		//WordOnlineprintdoc.document.write("document.getElementById('frame').src +='' ");
	  						    		//WordOnlineprintdoc.document.write("</script>");
	  						    		//WordOnlineprintdoc.document.write(WordOnlineprintdoc.document.getElementById('frame').src += '');
	  						    		//console.log('userdata')
	  						    		WordOnlineprintdoc.document.write("</script>");
	  						    		
	  						    		//WordOnlineprintdoc.document.write("<script>");
	  						    		//WordOnlineprintdoc.document.write("document.getElementById('frame').contentWindow.location.reload()");
	  						    		//WordOnlineprintdoc.document.write("</script>");
	  						    		//WordOnlineprintdoc.document.write("#document");
	  						    		//WordOnlineprintdoc.document.write("<!DOCTYPE html>");
	  						    		//WordOnlineprintdoc.document.write("<html>");
	  						    		//WordOnlineprintdoc.document.write("<head></head>");
	  						    		//WordOnlineprintdoc.document.write("<frameset cols='100%,*,100%'>");
	  						    		//WordOnlineprintdoc.document.write("<frame src='"+weburl+"'>");
	  						    		//WordOnlineprintdoc.document.write("</frameset>");
	  						    		//WordOnlineprintdoc.document.write("</html>");
	  						    		//WordOnlineprintdoc.document.write("</html>");
	  						    		//WordOnlineprintdoc.document.write("</iframe>");
	  						    		//WordOnlineprintdoc.document.write("</div>");
	  						    		WordOnlineprintdoc.document.write('</body></html>');  						    		
	  						    		*/
	  						    		//WordOnlineprintdoc.window.stop();
	
							},
			                  error : function(jqXHR, textStatus, errorThrown) {
			                        if (jqXHR.responseText == undefined) {
			                              console.log('undefined value from server');
			                        } else {

			                              console.log(jqXHR.responseText);
			                        }   
			                 }        
					}
					
			)
			
			
		}
		
		
		
		 //-----Get the Uploaded Data----------//
		function getUploadeddoc()
        {
			getaccesstoken()
			attachTable.setSelectedIndex(-1);
			var createCORSRequest = function(method, url) {
				  var xhr = new XMLHttpRequest();
				  if ("withCredentials" in xhr) {
				    // Most browsers.
				    xhr.open(method, url, false);
				  } else if (typeof XDomainRequest != "undefined") {
				    // IE8 & IE9
				    xhr = new XDomainRequest();
				    xhr.open(method, url);
				    console.log('XDomainRequest')
				  } else {
				    // CORS not supported.
				    xhr = null;
				  }
				  return xhr;
				};
      
             var myData = null;             
             var path  = encodeURIComponent("/drive/root:")
			
               // var url = "https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/root/children"
             var concatparentchildrootitemid = "('"+parentchildrootitemid+"')"
             var url = "https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/items"+concatparentchildrootitemid+"/children"
			 var id = '4D295985B7750062!163'
			   
			   console.log('url',url)
				
				var method = 'GET';
				var xhr = createCORSRequest(method, url);

				xhr.onload = function() {
				  // Success code goes here.
					if (xhr.readyState === xhr.DONE) {			        
			            console.log('response:',xhr.response);
			            console.log('responsejson:',xhr.JSON);
			            var jsondata = JSON.parse(xhr.responseText);
			            myData = jsondata.value	            
			            console.log('myData',myData);
			            attachHistory(myData)

								
					
				}  
				};

				xhr.onerror = function() {
				  // Error code goes here.
				};
                                
				xhr.setRequestHeader('Authorization', 'Bearer '+accesstoken);
            
             
            xhr.send();
            
           
        }
		
		function attachHistory(attachData)
		{				
			//onlinedocumentsnodecontrol.collapse();
	
			onlinedocumentsnodecontrol.destroyNodes();
			//Remove the history data
          	DocumentHistoryTable.unbindRows();
          	DocusignHistoryTable.unbindRows();
			var onedrivedataarray = [];
			
			if(attachData.length>0)
        	  {
        	     for(var i= 0;i<attachData.length;i++)
        	    	 {
        	    	 var onedrivedata = {};
        	    	// console.log('myDataloop',attachData)   
        	    	 	var value = attachData[i];
        	    	    onedrivedata.FileName = value.name;       	    	    
        	    	    var FileId = value.id;
        	    	    var FileName = value.name;
        	    	    console.log('IEFileName',FileName)
        	    	    var filetypelength = FileName.indexOf(".")
        	    	    //var filetypelengthpdf = FileName.indexOf(".pdf")
        	    	    // Check Same File Name exists,while Move or Copy the File
        	    	    if(slctdFileName ==FileName )
        	    	    	  CopyMoveFileExistsFlag = true;
        	    	    
        	    	    if("file" in attachData[i] )
        	    	    	{
        	    	    		if(FileName.indexOf(".doc")>0)
        	    	    			onedrivedata.FileType = "WordDocument";
        	    	    		else if(FileName.indexOf(".xls")>0)
        	    	    			onedrivedata.FileType = "ExcelDocument";
        	    	    		else if(FileName.indexOf(".ppt")>0)
        	    	    			onedrivedata.FileType = "PowerPointDocument"; 	    	    		
        	    	    		else if(FileName.indexOf(".pdf")>0)
        	    	    			onedrivedata.FileType = "PDFDocument";
        	    	    		else if(FileName.indexOf(".rar")>0 ||FileName.indexOf(".zip")>0 )
        	    	    			onedrivedata.FileType = "WINRARDocument";
        	    	    		else if("image" in attachData[i] )
        	    	    			onedrivedata.FileType = "ImageDocument";
        	    	    		else 
        	    	    			onedrivedata.FileType = "TextDocument";
        	    	    		onedrivedata.AttachmentID = value.id;
        	    	    		onedrivedata.DownloadURLID = value["@content.downloadUrl"];
        	    	    			if(value.size>=1073741824) {onedrivedata.size=(value.size/1073741824).toFixed(2)+' GB';}
        	    	    		      else if (value.size>=1048576)    {onedrivedata.size=(value.size/1048576).toFixed(2)+' MB';}
        	    	    		      else if (value.size>=1024)       {onedrivedata.size=(value.size/1024).toFixed(2)+' KB';}
        	    	    		      else if (value.size>=0)           {onedrivedata.size=value.size+' bytes';}
        	    	    			//onedrivedata.size         = value.size/1024+" KB"
        	    	    		onedrivedataarray[onedrivedataarray.length]=onedrivedata
        	    	    	
        	    	    	}
        	    	    else if ("folder" in attachData[i])
						{
							console.log('folderdata',attachData[i].name)
							
							var folderid = attachData[i].id
							var NodeTypeCore = sap.ui.getCore().byId(attachData[i].name+"_"+folderid)
					        if (NodeTypeCore != "undefined"&& NodeTypeCore != null && onlinedocumentsnodecontrol.sId.indexOf("-Clone")<0 )
					        	NodeTypeCore.destroy();
							var NodeTypeCloneCore = sap.ui.getCore().byId(attachData[i].name+"_"+folderid+"-Clone")
							if(NodeTypeCloneCore != "undefined"&& NodeTypeCloneCore != null)
								NodeTypeCloneCore.destroy(); 
							//--Create Child folders
							if(onlinedocumentsnodecontrol.sId.indexOf("-Clone")<0)
								var nodenameId = attachData[i].name+"_"+folderid
							else
								var nodenameId = attachData[i].name+"_"+folderid+"-Clone"	
							var node = new sap.ui.commons.TreeNode(nodenameId,{
			      	  	        icon:"images/OnlineDocfolder.png",
			      	            text: attachData[i].name, 
			      	            expanded: true,
			      	            selected: function(oControlEvent)
			      	            {
			      	            	var selectedFolderPath = oControlEvent.getSource().getId();
			      	            	onlinedocumentsnodecontrol = sap.ui.getCore().byId(selectedFolderPath)
			      	            	console.log('onlinedocumentsnodecontrol',onlinedocumentsnodecontrol);
			      	            	slcnodeparentid = onlinedocumentsnodecontrol.oParent.sId;			      	            	
			      	            	selectedfoldernode = oControlEvent.getSource().getText()
			      	            	parentchildrootitemid = selectedFolderPath.split("_")[1]
			      	            	console.log('beforeparentchildrootitemid',parentchildrootitemid);
			      	            	if(parentchildrootitemid.indexOf("-Clone")>0)
			      	            		parentchildrootitemid = parentchildrootitemid.split("-Clone")[0]
			      	            	console.log('selectedFolderPath',selectedFolderPath);
			      	            	console.log('afterparentchildrootitemid',parentchildrootitemid);
			      	            	DMScontentpanel.setTitle(new sap.ui.core.Title({
			      	      			text : 	selectedfoldernode
			      	      		}));
			      	            	if(selectedFolderPath.indexOf("-Clone")<0)
			      	            		{
			      	            			slctdId =  parentchildrootitemid
			      	            			slctdFileName = selectedFolderPath.split("_")[0]   
			      	            		}
			      	            		
			      	            	if(selectedfoldernode=="Sharedwithme" || selectedfoldernode=="SignDocuments")
			      	            	{
			      	            		buttonrefresh()
			      	            		Newbutton.setEnabled(false);
			      	            		deletebutton.setEnabled(false);
			      	            		uploadButton.setEnabled(false);
			      	            		Collaborationbutton.setEnabled(false);
			      	            	}	
			      	            		
			      	            	else
			      	            	{
			      	            		buttonrefresh()
			      	            		Newbutton.setEnabled(true);
			      	            		deletebutton.setEnabled(true);
			      	            		uploadButton.setEnabled(true);
			      	            		Collaborationbutton.setEnabled(true);
			      	            	}
			      	            //Remove the history data
			      	            	DocumentHistoryTable.unbindRows();	
			      	            	getUploadeddoc()
			      	            	
			      	            	
			      	            }
			      	            	
			      	            });
							
							 						 
								onlinedocumentsnodecontrol.addNode(node);							  							    
			      	  	        
							
						}
        	    	    

        	    	 }
        	     onlinedocumentsnodecontrol.expand();
        	     

        	  }
					console.log("loopcheck",folderMoveCopyDialog.isOpen());
					if(attachData!=null && !folderMoveCopyDialog.isOpen() ){
						console.log("loopcheck",folderMoveCopyDialog.isOpen());
						attchArr = null;
						attchArr = attachData;
						var conModel = new sap.ui.model.json.JSONModel();
			                conModel.setData({rows : onedrivedataarray,attachemntsCols : attachemntsCols});		                
			                attachTable.setModel(conModel);
								attachTable.bindAggregation(
												"columns",
												"/attachemntsCols/cols1",
												function(sId,oContext) {
													var textTV = new sap.ui.commons.TextView();
													var bindString = oContext.getProperty("BindingAttribute");
													var bindwidth = oContext.getProperty("width");
													return new sap.ui.table.Column(sId,
															{	label : "{ColumnName}",template : textTV.bindText(bindString),width:bindwidth,
																sortProperty : bindString,filterProperty : bindString
															});
												});
								
								
								otablebinding = attachTable.bindRows("/rows");
								var columnobj = attachTable.getColumns()[3];
								columnobj.setVisible(false)
								var columnobjid = attachTable.getColumns()[2];
								columnobjid.setVisible(false)
								
								
								dashboardlabel.setText("Overall Document History");
								historydocid = null;
								
								dashboardhtml
			      	   			.setContent('<div>'
			      	                    + '<object width="800px" height="250px" type="text/html" data="com/atachi/base/analytics/OnlineDocPieChart.html?docid=null">'
			      	                    + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
			      	                    + '</object>' + '</div>'
			      	             );
			      	             
								if(!busytimer)
									{
									console.log('uploadtimerstarts',busytimer);
									busytimer = true;
									var mydocumentreadystate =	setInterval(function() {
										
										if(window.frames.length>0)
												{
													console.log('window',window.frames[0].document.readyState);
													sap.ui.core.BusyIndicator.show(0);
													if(window.frames[0].document.readyState==="complete")
														{
															sap.ui.core.BusyIndicator.hide();							
															clearInterval(mydocumentreadystate);
															busytimer = false;
														
														}
													
												}	
									
									},100);
									
									
									}
									
						
	
					}
					
      	       

		}
		
		 //-----Get the Access token----------//
		function getaccesstoken()
        {
			var createCORSRequestpost = function(method, url) {
				  var xhr = new XMLHttpRequest();
				  if ("withCredentials" in xhr) {
				    // Most browsers.
				    xhr.open(method, url, false);
				  } else if (typeof XDomainRequest != "undefined") {
				    // IE8 & IE9
				    xhr = new XDomainRequest();
				    xhr.open(method, url);
				    console.log('XDomainRequest')
				  } else {
				    // CORS not supported.
				    xhr = null;
				  }
				  return xhr;
				};
      
             var myDataaccesstoken = null;  
            // var requestdata = "client_id=0fdd1d7b-60c8-4f74-9412-93927b37a8b9&redirect_uri=https://myapp.atachisystems.com/myapp/callback&client_secret=Fmo6Bd/7bd1CEj3Tq1/hzQNJkXNaQ7bdFdeEFZGowc4=&refresh_token=AQABAAAAAADRNYRQ3dhRSrm-4K-adpCJLDu9FtZpHetRpgBKnUncgYMGWj6KJiFY7xNoxIXoMssFlO_t1rqZ111n2CD0u-p9PNxhwHpzmU4LLMKbDzSd3nvLEXuVEbxqymMaMec0Sj6Wn7Pp3Mk0gHJyBRv89IL_Adik-tQS23QVjtaQTI-nk3dXbsZxtKeFEMsIMYVuF_PiUIoeIpxx3D9id0Pe4tVdJkKLwXk6C1J49MeveAzGZ_04-qWu1g1smDe0OijxXGJvT2Kjf2-DMVDTkJb3FOohyzD216z839JRvhzPdGNHeDhbjnnVHV2-GvFYZAumaEKQU001SC66MgIFwm7fdU5oyyucEEuMUygwUzac_p7voIcfowGRDgsxN68d3n8woz-9PUNlDcfn08XFinSG6saWX3uaD5R0kcdEQOQP0JBzatOpY4KypJaRklPFXozR2d6s2th7HemYP_ZGddJp6oV0vVbjxR1pFONnGDcg5TqcEFtBwM7Fns9N8V_v_gxxlYDT3oHSNgSQjc1Ie-T-H_lm6kI2lZrS181mrxtH4liESgiviWlq1xL5bhxXyWtX1y97iPYsHRkreSVLgnFionLsD26IJ6hBhtudUnqmMBO__ASsnsP3uPe5IvUb4KuCj-WwVTSMDnUE0t9FMblrYQgZbm9s5fyhXjX08keEJbf3Ml8R1J53t7_e1x_aXKZ_bA4gAA&grant_type=refresh_token&resource=https://atachisystemssanjose-my.sharepoint.com/";
             var requestdata = "client_id=0fdd1d7b-60c8-4f74-9412-93927b37a8b9&redirect_uri=https://myapp.atachisystems.com/myapp/callback&client_secret=Fmo6Bd/7bd1CEj3Tq1/hzQNJkXNaQ7bdFdeEFZGowc4=&refresh_token="+refreshtoken+"&grant_type=refresh_token&resource=https://atachisystemssanjose-my.sharepoint.com/";
             var path  = encodeURIComponent("/drive/root:")
				//var url = "https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/root/children";
                var url = "https://login.microsoftonline.com/common/oauth2/token"
				var id = '4D295985B7750062!163'
			   //var url = "https://api.onedrive.com/v1.0/drive/items/"+ JSON.stringify(items)+"/action.copy"	
			   console.log('url',url)
				//var url = 'https://api.onedrive.com/v1.0/drive/items/id/action.copy'
				var method = 'POST';
				var xhr = createCORSRequestpost(method, url);

				xhr.onload = function() {
				  // Success code goes here.
					if (xhr.readyState === xhr.DONE) {
						console.log("accessstatus",xhr.status)
					 if(xhr.status ==200)
					 {
						console.log('response:',xhr.response);
			            console.log('responsejson:',xhr.JSON);
			            var accesstokenjsondata = JSON.parse(xhr.responseText);
			            accesstoken = accesstokenjsondata.access_token
			            refreshtoken = accesstokenjsondata.refresh_token
			            console.log('myData',accesstokenjsondata);
			            createnewupdatetoken()
			            accesstokensuccess = true
						
					 }	
			            
					 else
						 {
						 	mbox("ERROR","Information","Kindly contact DMS administrator")
							accesstokensuccess= false
						 }

								
					
				}  
				};

				xhr.onerror = function() {
				  // Error code goes here.
					mbox("ERROR","Information","Check Network Connection")
					accesstokensuccess= false
				};
                                
				xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
				//xhr.setRequestHeader('Authorization', 'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsIng1dCI6IlliUkFRUlljRV9tb3RXVkpLSHJ3TEJiZF85cyIsImtpZCI6IlliUkFRUlljRV9tb3RXVkpLSHJ3TEJiZF85cyJ9.eyJhdWQiOiJodHRwczovL2F0YWNoaXN5c3RlbXNzYW5qb3NlLW15LnNoYXJlcG9pbnQuY29tLyIsImlzcyI6Imh0dHBzOi8vc3RzLndpbmRvd3MubmV0LzZhYTY5OTJhLWFjNmUtNGY4Yy1iYTYwLTIyMjkyMDdkMjMzZS8iLCJpYXQiOjE0NzI1Mzc1NzIsIm5iZiI6MTQ3MjUzNzU3MiwiZXhwIjoxNDcyNTQxNDcyLCJhY3IiOiIxIiwiYW1yIjpbInB3ZCJdLCJhcHBpZCI6IjBmZGQxZDdiLTYwYzgtNGY3NC05NDEyLTkzOTI3YjM3YThiOSIsImFwcGlkYWNyIjoiMSIsImZhbWlseV9uYW1lIjoiUmFvIiwiZ2l2ZW5fbmFtZSI6Ik1la2FsYSIsImlwYWRkciI6IjExNS40Mi4zOS43NSIsIm5hbWUiOiJNZWthbGEgUmFvIiwib2lkIjoiMjk3ZTE1NGUtODg1Mi00MDAzLWE0YjgtNDEwZGZiNGYxZjk4IiwicHVpZCI6IjEwMDNCRkZEOTA2MDY2NDQiLCJzY3AiOiJBbGxTaXRlcy5GdWxsQ29udHJvbCBBbGxTaXRlcy5NYW5hZ2UgQWxsU2l0ZXMuUmVhZCBBbGxTaXRlcy5Xcml0ZSBDYWxlbmRhcnMuUmVhZCBDYWxlbmRhcnMuUmVhZFdyaXRlIENvbnRhY3RzLlJlYWQgQ29udGFjdHMuUmVhZFdyaXRlIERpcmVjdG9yeS5BY2Nlc3NBc1VzZXIuQWxsIERpcmVjdG9yeS5SZWFkLkFsbCBEaXJlY3RvcnkuUmVhZFdyaXRlLkFsbCBlbWFpbCBGaWxlcy5SZWFkIEZpbGVzLlJlYWQuQWxsIEZpbGVzLlJlYWQuU2VsZWN0ZWQgRmlsZXMuUmVhZFdyaXRlIEZpbGVzLlJlYWRXcml0ZS5BbGwgRmlsZXMuUmVhZFdyaXRlLkFwcEZvbGRlciBGaWxlcy5SZWFkV3JpdGUuU2VsZWN0ZWQgR3JvdXAuUmVhZC5BbGwgR3JvdXAuUmVhZFdyaXRlLkFsbCBNYWlsLlJlYWQgTWFpbC5SZWFkV3JpdGUgTWFpbC5TZW5kIE1haWxib3hTZXR0aW5ncy5SZWFkV3JpdGUgTXlGaWxlcy5SZWFkIE15RmlsZXMuV3JpdGUgTm90ZXMuQ3JlYXRlIE5vdGVzLlJlYWRXcml0ZSBOb3Rlcy5SZWFkV3JpdGUuQWxsIG9mZmxpbmVfYWNjZXNzIG9wZW5pZCBQZW9wbGUuUmVhZCBTaXRlcy5SZWFkLkFsbCBUYXNrcy5SZWFkV3JpdGUgVGVybVN0b3JlLlJlYWRXcml0ZS5BbGwgVXNlci5SZWFkIFVzZXIuUmVhZC5BbGwgVXNlci5SZWFkQmFzaWMuQWxsIFVzZXIuUmVhZFdyaXRlIFVzZXIuUmVhZFdyaXRlLkFsbCIsInN1YiI6Ikl1Q2RDRDlCLVdOYVpSOHllcWJGbld2RXJaZWIzVU9ibE9HQXBaWmh6eEkiLCJ0aWQiOiI2YWE2OTkyYS1hYzZlLTRmOGMtYmE2MC0yMjI5MjA3ZDIzM2UiLCJ1bmlxdWVfbmFtZSI6Ik1la2FsYUBhdGFjaGlzeXN0ZW1zLmNvbSIsInVwbiI6Ik1la2FsYUBhdGFjaGlzeXN0ZW1zLmNvbSIsInZlciI6IjEuMCJ9.SGWTxNLxLPSjuIN-cWG95zid_3qgNP9uhrJnzfU-3v1fLeHfrfH4eUGL2J69YOu69piHUoR302_IeTaDarOJP2pn_LVHHonrL6-e8ZdWI_rSKnHbVVH6wlRNlLzRgiozYln6mXOzQWnjBME7GSpKEBX-qGdksHjSBfVuvdlzlyzynwnfYjAa6NNoVUfuJD8ipJgZ-bo5Fs1iMKDzdRpXhMku8mLdsSP6tFHHelY6Mr0uPBqArMw0cXJzWO3DE2CFORbLKX-282OhcD3NPRu2-LIkLSpOlCTTTWMlxQLEM6sXhbAbzH-uAOlXNUy-CPZBgeO-f-Ce8aDS8oM2yQZM_g');
				xhr.setRequestHeader('Access-Control-Allow-Origin', '*');
             
            xhr.send(requestdata);
 
            
        }
		
		//----Check the new access/refresh token---// 
		
		// Display History of the Documets
        function Checkaccesstoken() 
	    {
        	//DocumentHistoryTable.unbindAggregation();
        	//DocumentHistoryTable.clearSelection();
			var DMStokenEntityName = {};
			DMStokenEntityName.EntityName = "DMSAccesstoken";	
			DMStokenEntityName.schemaName = schemaPackName;
			DMStokenEntityName.cdsName = cdsName;
			
			$.ajax({
						type : "POST",
						url : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
						contentType : "application/json",
						data : JSON.stringify(DMStokenEntityName),
						dataType : "json",
						beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(accessrefreshtoken) {
							var lastdate = accessrefreshtoken[0].last_modified_time;
							console.log('lastdate',new Date(lastdate))
							console.log('creationtime',new Date(accessrefreshtoken[0].creation_time))
							if(accessrefreshtoken.length>0)
								refreshtoken = accessrefreshtoken[0].refresh_token
							else
								createnewupdatetoken()
							
						}
					});
	

	}
        //---Create/Update the DMS token
        function createnewupdatetoken()
        {

			var obj={};		
			
	
			obj.access_token=accesstoken
			obj.refresh_token=refreshtoken
			obj.schemaName = schemaPackName;
			obj.cdsName = cdsName;
	
			$.ajax({
				type : "POST",
				url : "/"+schemaPackName+"/xsds/DMS/AddUpdateaccesstoken.xsjs",
				contentType : "application/json",
				data : JSON.stringify(obj),
				dataType : "json",
				async:false,
				beforeSend : function(data) {
					sap.ui.core.BusyIndicator.show(0);
				},
				complete : function(data) {
					sap.ui.core.BusyIndicator.hide();
				},
				success : function(accesstokenUpdated) {
					console.log("accesstokenUpdated",accesstokenUpdated);
				
					
					
                },error : function(response) {
					console.log("Request Failed==>",response);
					
							}
				});
			
	
        }
		
		 //-----Get the authorize access token----------//
		function getauthorizeaccesstoken()
        {
			var createCORSRequestpost = function(method, url) {
				  var xhr = new XMLHttpRequest();
				  if ("withCredentials" in xhr) {
				    // Most browsers.
				    xhr.open(method, url, false);
				  } else if (typeof XDomainRequest != "undefined") {
				    // IE8 & IE9
				    xhr = new XDomainRequest();
				    xhr.open(method, url);
				    console.log('XDomainRequest')
				  } else {
				    // CORS not supported.
				    xhr = null;
				  }
				  return xhr;
				};
      
             var myDataaccesstoken = null;  
            // var requestdata = "client_id=0fdd1d7b-60c8-4f74-9412-93927b37a8b9&redirect_uri=https://myapp.atachisystems.com/myapp/callback&client_secret=Fmo6Bd/7bd1CEj3Tq1/hzQNJkXNaQ7bdFdeEFZGowc4=&refresh_token=AQABAAAAAADRNYRQ3dhRSrm-4K-adpCJLDu9FtZpHetRpgBKnUncgYMGWj6KJiFY7xNoxIXoMssFlO_t1rqZ111n2CD0u-p9PNxhwHpzmU4LLMKbDzSd3nvLEXuVEbxqymMaMec0Sj6Wn7Pp3Mk0gHJyBRv89IL_Adik-tQS23QVjtaQTI-nk3dXbsZxtKeFEMsIMYVuF_PiUIoeIpxx3D9id0Pe4tVdJkKLwXk6C1J49MeveAzGZ_04-qWu1g1smDe0OijxXGJvT2Kjf2-DMVDTkJb3FOohyzD216z839JRvhzPdGNHeDhbjnnVHV2-GvFYZAumaEKQU001SC66MgIFwm7fdU5oyyucEEuMUygwUzac_p7voIcfowGRDgsxN68d3n8woz-9PUNlDcfn08XFinSG6saWX3uaD5R0kcdEQOQP0JBzatOpY4KypJaRklPFXozR2d6s2th7HemYP_ZGddJp6oV0vVbjxR1pFONnGDcg5TqcEFtBwM7Fns9N8V_v_gxxlYDT3oHSNgSQjc1Ie-T-H_lm6kI2lZrS181mrxtH4liESgiviWlq1xL5bhxXyWtX1y97iPYsHRkreSVLgnFionLsD26IJ6hBhtudUnqmMBO__ASsnsP3uPe5IvUb4KuCj-WwVTSMDnUE0t9FMblrYQgZbm9s5fyhXjX08keEJbf3Ml8R1J53t7_e1x_aXKZ_bA4gAA&grant_type=refresh_token&resource=https://atachisystemssanjose-my.sharepoint.com/";
             var requestdata = "client_id=0fdd1d7b-60c8-4f74-9412-93927b37a8b9&redirect_uri=https://myapp.atachisystems.com/myapp/callback&client_secret=Fmo6Bd/7bd1CEj3Tq1/hzQNJkXNaQ7bdFdeEFZGowc4=&code=AQABAAIAAADRNYRQ3dhRSrm-4K-adpCJFBRUFeC3XWJW1MyHhKMrdZbFDa6UymOKtPSgqg0v1MKcidzkd9fyFxHib0UOlRcFjSD2Hg8Osk8SKOl6lHP-EuDM3vd7WKxAwteZp3XzsnISAsmjxmdtGpgNa_nAR40PqSF1G3v8l8CpHu4vi2JThon3mWa-8QO7PWD7BvkCezJefHzpJibYfgem1p3-TWxtXwLawsifIxSYtvmqzulcvWdxcWjh8FGCzH4a5zz8i624O6hGafXOVd1XWOTyT22PQCTSECMZ9tbBFBMQfW2JqNdJ1Qso3hAW0HNFjKIvZtSynrfx6C_HCkYMmkw0_iS5wwjmVXOjN7cUfx6vdb9qeSSEbBWvfgs3u1do1sX6dtXszCZCl48apGd0__cjKgi38CxpladF1nuVgQ2QB3p2D-FOQkkx6QhrTgehMmwyBSx6sxJkl6DoLTPUg9_-uPh-yo4ML03j8fGPt7beH6orFFhvdHSJQeMcGySMZV81oDfpWTnwnFhjkQvpZKOjJcEe9hv41G_EfEkHrC3nOFjKnCAA&grant_type=authorization_code&resource=https://api.office.com/discovery/";
             var path  = encodeURIComponent("/drive/root:")
				//var url = "https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/root/children";
                var url = "https://login.microsoftonline.com/common/oauth2/token"
				var id = '4D295985B7750062!163'
			   //var url = "https://api.onedrive.com/v1.0/drive/items/"+ JSON.stringify(items)+"/action.copy"	
			   console.log('url',url)
				//var url = 'https://api.onedrive.com/v1.0/drive/items/id/action.copy'
				var method = 'POST';
				var xhr = createCORSRequestpost(method, url);

				xhr.onload = function() {
				  // Success code goes here.
					if (xhr.readyState === xhr.DONE) {			        
			            console.log('response:',xhr.response);
			            console.log('responsejson:',xhr.JSON);
			            var authorizeaccesstokenjsondata = JSON.parse(xhr.responseText);
			            accesstoken = authorizeaccesstokenjsondata.access_token
			            refreshtoken = authorizeaccesstokenjsondata.refresh_token
			            console.log('myDataaccess',authorizeaccesstokenjsondata);
			            

								
					
				}  
				};

				xhr.onerror = function() {
				  // Error code goes here.
					mbox("ERROR","Information","Check Network Connection")
				};
                                
				xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
				//xhr.setRequestHeader('Authorization', 'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsIng1dCI6IlliUkFRUlljRV9tb3RXVkpLSHJ3TEJiZF85cyIsImtpZCI6IlliUkFRUlljRV9tb3RXVkpLSHJ3TEJiZF85cyJ9.eyJhdWQiOiJodHRwczovL2F0YWNoaXN5c3RlbXNzYW5qb3NlLW15LnNoYXJlcG9pbnQuY29tLyIsImlzcyI6Imh0dHBzOi8vc3RzLndpbmRvd3MubmV0LzZhYTY5OTJhLWFjNmUtNGY4Yy1iYTYwLTIyMjkyMDdkMjMzZS8iLCJpYXQiOjE0NzI1Mzc1NzIsIm5iZiI6MTQ3MjUzNzU3MiwiZXhwIjoxNDcyNTQxNDcyLCJhY3IiOiIxIiwiYW1yIjpbInB3ZCJdLCJhcHBpZCI6IjBmZGQxZDdiLTYwYzgtNGY3NC05NDEyLTkzOTI3YjM3YThiOSIsImFwcGlkYWNyIjoiMSIsImZhbWlseV9uYW1lIjoiUmFvIiwiZ2l2ZW5fbmFtZSI6Ik1la2FsYSIsImlwYWRkciI6IjExNS40Mi4zOS43NSIsIm5hbWUiOiJNZWthbGEgUmFvIiwib2lkIjoiMjk3ZTE1NGUtODg1Mi00MDAzLWE0YjgtNDEwZGZiNGYxZjk4IiwicHVpZCI6IjEwMDNCRkZEOTA2MDY2NDQiLCJzY3AiOiJBbGxTaXRlcy5GdWxsQ29udHJvbCBBbGxTaXRlcy5NYW5hZ2UgQWxsU2l0ZXMuUmVhZCBBbGxTaXRlcy5Xcml0ZSBDYWxlbmRhcnMuUmVhZCBDYWxlbmRhcnMuUmVhZFdyaXRlIENvbnRhY3RzLlJlYWQgQ29udGFjdHMuUmVhZFdyaXRlIERpcmVjdG9yeS5BY2Nlc3NBc1VzZXIuQWxsIERpcmVjdG9yeS5SZWFkLkFsbCBEaXJlY3RvcnkuUmVhZFdyaXRlLkFsbCBlbWFpbCBGaWxlcy5SZWFkIEZpbGVzLlJlYWQuQWxsIEZpbGVzLlJlYWQuU2VsZWN0ZWQgRmlsZXMuUmVhZFdyaXRlIEZpbGVzLlJlYWRXcml0ZS5BbGwgRmlsZXMuUmVhZFdyaXRlLkFwcEZvbGRlciBGaWxlcy5SZWFkV3JpdGUuU2VsZWN0ZWQgR3JvdXAuUmVhZC5BbGwgR3JvdXAuUmVhZFdyaXRlLkFsbCBNYWlsLlJlYWQgTWFpbC5SZWFkV3JpdGUgTWFpbC5TZW5kIE1haWxib3hTZXR0aW5ncy5SZWFkV3JpdGUgTXlGaWxlcy5SZWFkIE15RmlsZXMuV3JpdGUgTm90ZXMuQ3JlYXRlIE5vdGVzLlJlYWRXcml0ZSBOb3Rlcy5SZWFkV3JpdGUuQWxsIG9mZmxpbmVfYWNjZXNzIG9wZW5pZCBQZW9wbGUuUmVhZCBTaXRlcy5SZWFkLkFsbCBUYXNrcy5SZWFkV3JpdGUgVGVybVN0b3JlLlJlYWRXcml0ZS5BbGwgVXNlci5SZWFkIFVzZXIuUmVhZC5BbGwgVXNlci5SZWFkQmFzaWMuQWxsIFVzZXIuUmVhZFdyaXRlIFVzZXIuUmVhZFdyaXRlLkFsbCIsInN1YiI6Ikl1Q2RDRDlCLVdOYVpSOHllcWJGbld2RXJaZWIzVU9ibE9HQXBaWmh6eEkiLCJ0aWQiOiI2YWE2OTkyYS1hYzZlLTRmOGMtYmE2MC0yMjI5MjA3ZDIzM2UiLCJ1bmlxdWVfbmFtZSI6Ik1la2FsYUBhdGFjaGlzeXN0ZW1zLmNvbSIsInVwbiI6Ik1la2FsYUBhdGFjaGlzeXN0ZW1zLmNvbSIsInZlciI6IjEuMCJ9.SGWTxNLxLPSjuIN-cWG95zid_3qgNP9uhrJnzfU-3v1fLeHfrfH4eUGL2J69YOu69piHUoR302_IeTaDarOJP2pn_LVHHonrL6-e8ZdWI_rSKnHbVVH6wlRNlLzRgiozYln6mXOzQWnjBME7GSpKEBX-qGdksHjSBfVuvdlzlyzynwnfYjAa6NNoVUfuJD8ipJgZ-bo5Fs1iMKDzdRpXhMku8mLdsSP6tFHHelY6Mr0uPBqArMw0cXJzWO3DE2CFORbLKX-282OhcD3NPRu2-LIkLSpOlCTTTWMlxQLEM6sXhbAbzH-uAOlXNUy-CPZBgeO-f-Ce8aDS8oM2yQZM_g');
				xhr.setRequestHeader('Access-Control-Allow-Origin', '*');
             
            xhr.send(requestdata);
 
            
        }
		// Open the data URL
	function OpendataViewedit(weburl)
	{
		console.log('old')
		$.ajax({
            //url: "https://atachisystemssanjose-my.sharepoint.com/personal/mekala_atachisystems_com/_layouts/15/guestaccess.aspx?guestaccesstoken=DL4fgTkpCaL5SKOhX3TSDfegKt%2baAz4aOZZU%2f4SvAlE%3d&docid=01ca093911e0b45d4bfeb9523726462eb&rev=1",
            url:weburl,
             data: {
                txtsearch: $('#appendedInputButton').val()
            },
            type: "GET",
            dataType: "html",
            //dataType: "json",
            async: false,
            success: function (data) {
              var datatest = data;
               windowdialog = window.open("about:blank");
                 //windowdialog.document.write("<html>")
                 //windowdialog.document.write("<head>")
                 //windowdialog.document.write("<script>")
                 //windowdialog.document.write("function myFunction() {setTimeout(function(){ windowdialog.window.stop()}}, 10000);");
                 //windowdialog.document.write("</script>")
                 //windowdialog.document.write("</head>")
                 //windowdialog.document.write("<body>")
                 //windowdialog.document.write("<script>")
              
                 windowdialog.document.write(datatest)
             //close();
              //setTimeout(close, 5000);
                 //windowdialog.document.write("</script>")
                 //windowdialog.document.write("</body></html>")
              
              //windowdialog.window.stop()
              
                var result = $('<div />').append(data).find('#showresults').html();
                $('#showresults').html(result);
                console.log("Checkkkkkkkkkkk"+data);
                //console.log(data.getElementById("ct104").action);
            },
            error: function (xhr, status) {
                alert("Sorry, there was a problem!");
            },
            complete: function (xhr, status) {
                //$('#showresults').slideDown('slow')
            }
        });   
    
    
	}

	// Open the PDF Data View URL
	function OpendataViewpdf(weburl)
	{
		
		
			
			windowdialog = window.open("about:blank");
		    console.log('windowdialog',windowdialog)
	
			//windowdialog.document.write("<!DOCTYPE html>");
			windowdialog.document.write("<html>");
		    windowdialog.document.write("<head>");
			//windowdialog.document.write("<META HTTP-EQUIV='Access-Control-Allow-Origin' CONTENT='https://jwxb58cb6644.us1.hana.ondemand.com'>");
		    windowdialog.document.write("</head>");
		    windowdialog.document.write("<body>");
		    windowdialog.document.write("<object width='100%' height='800' data='"+weburl+"' type='application/pdf'> <embed src='"+weburl+"' type='application/pdf' /></object>");
			//windowdialog.document.write("<object width='100%' height='800' data='"+weburl+"' type='application/pdf'></object>");
		    windowdialog.document.write("</body>");
		    windowdialog.document.write("</html>");
			//close();
	

		
		
 
	}

function close(){
//alert("entered");
setTimeout(function(){ windowdialog.window.stop();}, 60000);

}


		function download() {
		    var pom = document.createElement('a');
		    //pom.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text));
		    pom.setAttribute('href',slctddownloadurl)
		    //pom.setAttribute('download', filename);

		    if (document.createEvent) {
		    	console.log('downloadevent')
		        var event = document.createEvent('MouseEvents');
		        event.initEvent('click', true, true);
		        console.log('downloadinitevent');
		        pom.dispatchEvent(event);
		        

		    }
		    else {
		        pom.click();
		    }
		}
		
		//window.download.dir = "D:\NGIMES"
		
		// Open the kepwaredata URL
		function OpenKepwareBrowse()
		{
			
			$.ajax({
	            //url: "https://atachisystemssanjose-my.sharepoint.com/personal/mekala_atachisystems_com/_layouts/15/guestaccess.aspx?guestaccesstoken=DL4fgTkpCaL5SKOhX3TSDfegKt%2baAz4aOZZU%2f4SvAlE%3d&docid=01ca093911e0b45d4bfeb9523726462eb&rev=1",
	            url:"https://127.0.0.1:39320/iotgateway/browse",
	            // data: {
	               // txtsearch: $('#appendedInputButton').val()
	            //},
	            type: "GET",
	            contentType:"application/json",
	            //dataType: "html",
	            //dataType: "json",
	            async: false,
	            success: function (kepwaredata) {
	              console.log('kepwarebrowse',kepwaredata)
	               
	              
	            },
	            error: function (xhr, status) {
	                alert("Sorry, there was a problem!");
	            },
	            complete: function (xhr, status) {
	                //$('#showresults').slideDown('slow')
	            }
	        });   
	    
	    
		}
		
		// Open the kepwaredata URL
		function OpenKepwareDataRead()
		{
			
			$.ajax({
	            //url: "https://atachisystemssanjose-my.sharepoint.com/personal/mekala_atachisystems_com/_layouts/15/guestaccess.aspx?guestaccesstoken=DL4fgTkpCaL5SKOhX3TSDfegKt%2baAz4aOZZU%2f4SvAlE%3d&docid=01ca093911e0b45d4bfeb9523726462eb&rev=1",
	            url:"https://127.0.0.1:39320/iotgateway/read?ids=Simulation Examples.Functions.Ramp4&ids=Simulation Examples.Functions.Random4&ids=Simulation Examples.Functions.Sine1",
	            // data: {
	               // txtsearch: $('#appendedInputButton').val()
	            //},
	            type: "GET",
	            contentType:"application/json",
	            //dataType: "html",
	            //dataType: "json",
	            async: false,
	            success: function (kepwaredataread) {
	              console.log('kepwarebrowseread',kepwaredataread)
	               
	              
	            },
	            error: function (xhr, status) {
	                alert("Sorry, there was a problem!");
	            },
	            complete: function (xhr, status) {
	                //$('#showresults').slideDown('slow')
	            }
	        });   
	    
	    
		}
		
		
		// CreaterootFolder 
		function createrootfolder()
		{
			
			var folderdata = {
	            	  "name": rootPackagename,
	            	  "folder": {"childCount": 0}

    	  
        	}
			$.ajax({
	            
	            url:"https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/root/children",
	            headers:{Authorization:'Bearer '+accesstoken},
	            type: "POST",
	            contentType:"application/json",
	            data:JSON.stringify(folderdata),
	            async: false,
	            success: function (rootfolderCreated) {
	              console.log('rootfolderCreated',rootfolderCreated)	             
	              parentrootitemid = rootfolderCreated.id;
	              SearchrootitemFileData()               
	              
	            },
	            error: function (xhr, status) {
	                alert("Sorry, there was a problem!");
	            },
	            complete: function (xhr, status) {
	                //$('#showresults').slideDown('slow')
	            }
	        });   
	    
	    
		}
		
		// Create root child Folder 
		function CreaterootchildFolder(concatparentrootitemid)
		{
			
			var folderdata = {
	            	  "name":sessionUserId,
	            	  "folder": {"childCount": 0}

    	  
        	}
			$.ajax({
	            //url: "https://atachisystemssanjose-my.sharepoint.com/personal/mekala_atachisystems_com/_layouts/15/guestaccess.aspx?guestaccesstoken=DL4fgTkpCaL5SKOhX3TSDfegKt%2baAz4aOZZU%2f4SvAlE%3d&docid=01ca093911e0b45d4bfeb9523726462eb&rev=1",
	            url:"https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/items"+concatparentrootitemid+"/children",
	            headers:{Authorization:'Bearer '+accesstoken},
	            type: "POST",
	            contentType:"application/json",
	            data:JSON.stringify(folderdata),

	            //dataType: "html",
	            //dataType: "json",
	            async: false,
	            success: function (rootchildfolderCreated) {
	              console.log('rootchildfolderCreated',rootchildfolderCreated)            
	              parentchildrootitemid = rootchildfolderCreated.id;
              
	              
	            },
	            error: function (xhr, status) {
	            	prompt("Sorry, there was a problem!");
	            },
	            complete: function (xhr, status) {
	                //$('#showresults').slideDown('slow')
	            }
	        });   
	    
	    
		}
		
		// CreateFolder 
		function CreaterootchildSharedUserFolder(concatsharedparentrootitemid)
		{
			
			var folderdata = {
	            	  "name":Shareduserid,
	            	  "folder": {"childCount": 0}

    	  
        	}
			$.ajax({
	            //url: "https://atachisystemssanjose-my.sharepoint.com/personal/mekala_atachisystems_com/_layouts/15/guestaccess.aspx?guestaccesstoken=DL4fgTkpCaL5SKOhX3TSDfegKt%2baAz4aOZZU%2f4SvAlE%3d&docid=01ca093911e0b45d4bfeb9523726462eb&rev=1",
	            url:"https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/items"+concatsharedparentrootitemid+"/children",
	            headers:{Authorization:'Bearer '+accesstoken},
	            type: "POST",
	            contentType:"application/json",
	            data:JSON.stringify(folderdata),

	            //dataType: "html",
	            //dataType: "json",
	            async: false,
	            success: function (SharedparentchildrootitemidfolderCreated) {
	              console.log('SharedparentchildrootitemidfolderCreated',SharedparentchildrootitemidfolderCreated)            
	              Sharedparentchildrootitemid = SharedparentchildrootitemidfolderCreated.id;
              
	              
	            },
	            error: function (xhr, status) {
	            	prompt("Sorry, there was a problem!");
	            },
	            complete: function (xhr, status) {
	                //$('#showresults').slideDown('slow')
	            }
	        });   
	    
	    
		}
		
		// CreateSharedFolder 
		function CreaterootchildSharedFolder(concatparentrootshareditemid)
		{
			
			var folderdata = {
	            	  "name": "Sharedwithme",
	            	  "folder": {"childCount": 0}

    	  
        	}
			$.ajax({
	            //url: "https://atachisystemssanjose-my.sharepoint.com/personal/mekala_atachisystems_com/_layouts/15/guestaccess.aspx?guestaccesstoken=DL4fgTkpCaL5SKOhX3TSDfegKt%2baAz4aOZZU%2f4SvAlE%3d&docid=01ca093911e0b45d4bfeb9523726462eb&rev=1",
	            url:"https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/items"+concatparentrootshareditemid+"/children",
	            headers:{Authorization:'Bearer '+accesstoken},
	            type: "POST",
	            contentType:"application/json",
	            data:JSON.stringify(folderdata),

	            //dataType: "html",
	            //dataType: "json",
	            async: false,
	            success: function (rootchildsharedfolderCreated) {
	              SharedFolderItemId = 	rootchildsharedfolderCreated.id;
	              console.log('rootchildsharedfolderCreated',rootchildsharedfolderCreated)             
	              
	            },
	            error: function (xhr, status) {
	            	prompt("Sorry, there was a problem!");
	            },
	            complete: function (xhr, status) {
	                //$('#showresults').slideDown('slow')
	            }
	        });   
	    
	    
		}
		
		// CreateFolder for Parent Folder
		function Createchildfolderparentrootidfolder()
		{
			
			var folderdata = {
	            	  "name": OnlineDocTF.getValue().split(" ").join("-"),
	            	  "folder": {"childCount": 0}

    	  
        	}
			$.ajax({
	            //url: "https://atachisystemssanjose-my.sharepoint.com/personal/mekala_atachisystems_com/_layouts/15/guestaccess.aspx?guestaccesstoken=DL4fgTkpCaL5SKOhX3TSDfegKt%2baAz4aOZZU%2f4SvAlE%3d&docid=01ca093911e0b45d4bfeb9523726462eb&rev=1",
	            url:"https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/items"+"('"+parentchildrootitemid+"')"+"/children",
	            headers:{Authorization:'Bearer '+accesstoken},
	            type: "POST",
	            contentType:"application/json",
	            data:JSON.stringify(folderdata),

	            //dataType: "html",
	            //dataType: "json",
	            async: false,
	            success: function (rootchildparentfolderCreated) {
	              console.log('rootchildparentfolderCreated',rootchildparentfolderCreated)            
	             // parentchildrootitemid = rootchildfolderCreated.id;
              
	              
	            },
	            error: function (xhr, status) {
	            	prompt("Sorry, there was a problem!");
	            },
	            complete: function (xhr, status) {
	                //$('#showresults').slideDown('slow')
	            }
	        });   
	    
	    
		}
		
		// CreateSignDocumentsFolder 
		function CreaterootchildSignDocFolder(concatparentrootsignitemid)
		{
			
			var folderdata = {
	            	  "name": "SignDocuments",
	            	  "folder": {"childCount": 0}

    	  
        	}
			$.ajax({
	            //url: "https://atachisystemssanjose-my.sharepoint.com/personal/mekala_atachisystems_com/_layouts/15/guestaccess.aspx?guestaccesstoken=DL4fgTkpCaL5SKOhX3TSDfegKt%2baAz4aOZZU%2f4SvAlE%3d&docid=01ca093911e0b45d4bfeb9523726462eb&rev=1",
	            url:"https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/items"+concatparentrootsignitemid+"/children",
	            headers:{Authorization:'Bearer '+accesstoken},
	            type: "POST",
	            contentType:"application/json",
	            data:JSON.stringify(folderdata),

	            //dataType: "html",
	            //dataType: "json",
	            async: false,
	            success: function (rootchildSignDocfolderCreated) {
	              SignDocFolderItemId = 	rootchildSignDocfolderCreated.id;
	              console.log('rootchildSignDocfolderCreated',rootchildSignDocfolderCreated)             
	              
	            },
	            error: function (xhr, status) {
	            	prompt("Sorry, there was a problem!");
	            },
	            complete: function (xhr, status) {
	                //$('#showresults').slideDown('slow')
	            }
	        });   
	    
	    
		}
		
		// DeleteFolder
		function DeleteFolder()
		{
			
			var folderdata = {
	            	  "name": "admin",
	            	  "folder": {"childCount": 0}

    	  
        	}
			
			$.ajax({
	            //url: "https://atachisystemssanjose-my.sharepoint.com/personal/mekala_atachisystems_com/_layouts/15/guestaccess.aspx?guestaccesstoken=DL4fgTkpCaL5SKOhX3TSDfegKt%2baAz4aOZZU%2f4SvAlE%3d&docid=01ca093911e0b45d4bfeb9523726462eb&rev=1",
	            url:"https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/items"+"('"+slctdId+"')",
	            headers:{Authorization:'Bearer '+accesstoken},
	            type: "DELETE",
	            //contentType:"application/json",
	            //data:JSON.stringify(folderdata),

	            //dataType: "html",
	            //dataType: "json",
	            async: false,
	            success: function (folderCreated) {
	              console.log('folderCreated',folderCreated)
	               
	              
	            },
	            error: function (xhr, status) {
	                alert("Document had been Edited by Other User,Can't able to delete the document");
	            },
	            complete: function (xhr, status) {
	                //$('#showresults').slideDown('slow')
	            }
	        });   
	    
	    
		}
		
		// Get Item Meta Data
		function getitemmetadata()
		{
			

			$.ajax({
	            //url: "https://atachisystemssanjose-my.sharepoint.com/personal/mekala_atachisystems_com/_layouts/15/guestaccess.aspx?guestaccesstoken=DL4fgTkpCaL5SKOhX3TSDfegKt%2baAz4aOZZU%2f4SvAlE%3d&docid=01ca093911e0b45d4bfeb9523726462eb&rev=1",
	            url:"https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/items"+"('"+slctdId+"')",
	            headers:{Authorization:'Bearer '+accesstoken},
	            type: "GET",
	           
	            async: false
	        }).complete(function ( itemmetadata ) {
	        	var itemmetadatajson = JSON.parse(itemmetadata.responseText);
	        	if("folder" in itemmetadatajson )
	        	{   parentchildrootitemid = itemmetadatajson.parentReference.id;
	        		onlinedocumentsnodecontrol = sap.ui.getCore().byId(slcnodeparentid)
	        		console.log(itemmetadata.responseText); 
	        	}	
	        		
	        		
			     // Log the JSON varresponse to prove this worked 
			     
			    
		 });   
	    
	    
		}
		
		// Get Drive Free Memory Data
		function getquotamemorydata()
		{
			
			
			$.ajax({
	            //url: "https://atachisystemssanjose-my.sharepoint.com/personal/mekala_atachisystems_com/_layouts/15/guestaccess.aspx?guestaccesstoken=DL4fgTkpCaL5SKOhX3TSDfegKt%2baAz4aOZZU%2f4SvAlE%3d&docid=01ca093911e0b45d4bfeb9523726462eb&rev=1",
	            url:"https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive",
	            headers:{Authorization:'Bearer '+accesstoken},
	            type: "GET",
	           
	            async: false
	        }).complete(function ( itemquotametadata ) {
	        	var itemquotametadatajson = JSON.parse(itemquotametadata.responseText);
	        	console.log('itemquotametadatajson',itemquotametadatajson);
	        	
	        	quotamemoryremaining = itemquotametadatajson.quota.remaining;
	        		
	        		
	        		
			     // Log the JSON varresponse to prove this worked 
			     
			    
		 });   
	    
	    
		}
		
		// Search root file folder 
		function SearchrootFileData()
		{
			var searchrootpackagefolder = false;
			$.ajax({
				url:"https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/root?expand=children",
	            //url:"https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/root/view.search?q="+rootPackagename,
	            headers:{Authorization:'Bearer '+accesstoken},
	            type: "GET",
	            contentType:"application/json",
	            
	            async: false,
	            success: function (rootFileData) {
	              console.log('rootFileData',rootFileData);
	              var rootFileDatavalue = rootFileData.children;
	              if(rootFileDatavalue.length>0)
	            	  {
	            	  for(var folder in rootFileDatavalue)
	            		  {
	            		    if(rootFileDatavalue[folder].name ==rootPackagename )
	            		    	{
	            		    	 parentrootitemid = rootFileDatavalue[folder].id
			               	     SearchrootitemFileData()
			            	     console.log('parentrootitemid',parentrootitemid);
		            		  	 searchrootpackagefolder= true;
		            		  	 break;
	            		    	
	            		    	}
	            		  	 
	            		  }
	            	     
	            	  
	            	  }
	             if(!searchrootpackagefolder)
	            	  {
	            	     createrootfolder()
	            	  
	            	  }
	              
	            },
	            error: function (xhr, status) {
	                alert("Sorry, there was a problem!");
	            },
	            complete: function (xhr, status) {
	                //$('#showresults').slideDown('slow')
	            }
	        });   
	    
	    
		}
		// Search root item file folder 
		function SearchrootitemFileData()
		{
			var foldersearch = false;
			var  concatparentrootitemid = "('"+parentrootitemid+"')"
			$.ajax(
					{
						
				url:"https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/items"+concatparentrootitemid+"?expand=children",
	            //url:"https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/items"+concatparentrootitemid+"/view.search?q="+sessionUserId,
	            headers:{Authorization:'Bearer '+accesstoken},
	            type: "GET",	            
	            async: false,
	            success: function (rootchildFileData) {
	              console.log('rootchildFileData',rootchildFileData);
	              var rootchildFileDatavalue = rootchildFileData.children;
	              if(rootchildFileDatavalue.length>0)
	            	  {        	    
	            	   for(var folder in rootchildFileDatavalue)
	            		  {
	            		   	if(rootchildFileDatavalue[folder].name == sessionUserId )
	            		   	{
	            		   	     parentchildrootitemid = rootchildFileDatavalue[folder].id
		  	            	     SearchrootitemSharedFileData()
		  	            	     getUploadeddoc()            	     
		  	            	     console.log('parentchildrootitemid',parentchildrootitemid);
	            		   	     foldersearch = true;
	            		   		 break;
	            		   		
	            		   	}		  	            	  	 
	            		   
	            		  }  	                  
	            	  
	            	  }
	              if(!foldersearch)
	            	  {
	            	  	CreaterootchildFolder(concatparentrootitemid)
	            	  	SearchrootitemSharedFileData()
	            	  	getUploadeddoc()
	            	  
	            	  }
	              
	            },
	            error: function (xhr, status) {
	                alert("Sorry, there was a problem!");
	            },
	            complete: function (xhr, status) {
	                //$('#showresults').slideDown('slow')
	            }
	        });   
	    
	    
		}
		
		// Search Shared root item file folder 
		function SearchSharedrootitemFileData()
		{
			var searchshareusername = false;
			
			var  concatsharedparentrootitemid = "('"+parentrootitemid+"')"
			$.ajax(
					{
						
				url:"https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/items"+concatsharedparentrootitemid+"?expand=children",
	            //url:"https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/items"+concatsharedparentrootitemid+"/view.search?q="+Shareduserid,
	            headers:{Authorization:'Bearer '+accesstoken},
	            type: "GET",
	            contentType:"application/json",
	            
	            async: false,
	            success: function (rootsharedchildFileData) {
	              console.log('rootsharedchildFileData',rootsharedchildFileData);
	              //var rootSharedchildFileDatavalue = rootsharedchildFileData.value;
	              var rootSharedchildFileDatavalue = rootsharedchildFileData.children;
	              //if(rootSharedchildFileDatavalue.length>0)
	              for(var folder in rootSharedchildFileDatavalue)
	            	  {
	            	  if(rootSharedchildFileDatavalue[folder].name == Shareduserid)
	            		  {            		     
	            		  	 Sharedparentchildrootitemid = rootSharedchildFileDatavalue[folder].id
		            	  	 SearchSharedlinkrootitemFileData()
		            	  	 createshareddoconline()
		            	  	 searchshareusername = true;
	            		  	 break;
	            		  }
	            	  	 
	            	  }
	              if(!searchshareusername)
	            	  {
	            	  	CreaterootchildSharedUserFolder(concatsharedparentrootitemid)
	            	  	SearchSharedlinkrootitemFileData()
	            	  	createshareddoconline()
	            	  
	            	  }
	              
	            },
	            error: function (xhr, status) {
	                alert("Sorry, there was a problem!");
	            },
	            complete: function (xhr, status) {
	                //$('#showresults').slideDown('slow')
	            }
	        });   
	    
	    
		}
		// Search root item Shared file folder 
		function SearchrootitemSharedFileData()
		{
			var searchsharefolder = false;
			var sharedtext = "Sharedwithme";
			var  concatparentrootshareditemid = "('"+parentchildrootitemid+"')"
			$.ajax(
					{
				
	            url:"https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/items"+concatparentrootshareditemid+"?expand=children",
	            headers:{Authorization:'Bearer '+accesstoken},
	            type: "GET",
	            contentType:"application/json",
	            
	            async: false,
	            success: function (rootchildsharedfolderFileData) {
	              
	            	var rootsharedFileDatavalue = rootchildsharedfolderFileData.children;
	            	console.log('rootsharedFileDatavalue',rootsharedFileDatavalue)
	            for(var folder in rootsharedFileDatavalue)
	            	{
	            	  if(rootsharedFileDatavalue[folder].name == "Sharedwithme")
	            		  {
	            		     searchsharefolder =true;
	            		     SearchrootitemSignDocFileData()
	            		     break;
	            		  }
	            		  
	            	     
	            	
	            	}
	              
	              if(!searchsharefolder)
	            	  {
	            	  	CreaterootchildSharedFolder(concatparentrootshareditemid)
	            	  	// Search for Sign Doc Folder
	            	  	SearchrootitemSignDocFileData()
	            	  
	            	  }
	              
	            },
	            error: function (xhr, status) {
	                alert("Sorry, there was a problem!");
	            },
	            complete: function (xhr, status) {
	                //$('#showresults').slideDown('slow')
	            }
	        });   
	    
	    
		}
		
		// Search root item Sign Doc file folder 
		function SearchrootitemSignDocFileData()
		{
			var searchsignfolder = false;
			var sharedtext = "SignDocuments";
			var  concatparentrootsignitemid = "('"+parentchildrootitemid+"')"
			$.ajax(
					{
				
	            url:"https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/items"+concatparentrootsignitemid+"?expand=children",
	            headers:{Authorization:'Bearer '+accesstoken},
	            type: "GET",
	            contentType:"application/json",
	            
	            async: false,
	            success: function (rootchildsigndocfolderFileData) {
	              
	            	var rootsignFileDatavalue = rootchildsigndocfolderFileData.children;
	            	console.log('rootsignFileDatavalue',rootsignFileDatavalue)
	            for(var folder in rootsignFileDatavalue)
	            	{
	            	  if(rootsignFileDatavalue[folder].name == "SignDocuments")
	            		  {
	            		  	 searchsignfolder =true;
	            		  	 SignDocFolderItemId = rootsignFileDatavalue[folder].id
	            		     break;
	            		  }
	            		  
	            	     
	            	
	            	}
	              
	              if(!searchsignfolder)
	            	  {
	            	   CreaterootchildSignDocFolder(concatparentrootsignitemid)
	            	  
	            	  }
	              
	            },
	            error: function (xhr, status) {
	                alert("Sorry, there was a problem!");
	            },
	            complete: function (xhr, status) {
	                //$('#showresults').slideDown('slow')
	            }
	        });   
	    
	    
		}
		
		// Search root item Shared link file folder 
		function SearchSharedlinkrootitemFileData()
		{
			var searchsharedfolder  = false;
			var sharedtext = "Sharedwithme";
			var  concatparentrootshareditemid = "('"+Sharedparentchildrootitemid+"')"
			$.ajax(
					{
				url:"https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/items"+concatparentrootshareditemid+"?expand=children",
	            //url:"https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/items"+concatparentrootshareditemid+"/view.search?q="+sharedtext,
	            headers:{Authorization:'Bearer '+accesstoken},
	            type: "GET",
	            contentType:"application/json",            
	            async: false,
	            success: function (rootchildsharedfolderFileData) {
	              
	             var rootsharedFileDatavalue = rootchildsharedfolderFileData.children;
	             for(var folder in rootsharedFileDatavalue)
	            	  {
	            	    if(rootsharedFileDatavalue[folder].name == "Sharedwithme")
	            	    	{ 
	            	    	SharedFolderItemId = rootsharedFileDatavalue[folder].id;
		            	    searchsharedfolder = true;	            	    
		            	  	console.log('rootchildsharedfolderFileData',rootsharedFileDatavalue); 
		            	  	console.log('SharedFolderItemId',SharedFolderItemId);
		            	  	break;            	    		            	    	
	            	    	}
	            	  	
	            	  }
	              if(!searchsharedfolder)
	            	  {
	            	  	CreaterootchildSharedFolder(concatparentrootshareditemid)
	            	  
	            	  }
	              
	            },
	            error: function (xhr, status) {
	                alert("Sorry, there was a problem!");
	            },
	            complete: function (xhr, status) {
	                //$('#showresults').slideDown('slow')
	            }
	        });   
	    
	    
		}
		
		// Move the Selected file to Folder
		function MoveFileToFolder(){
	           
			var headers  = {'Access-Control-Allow-Origin':'*'};
			
			var createCORSRequest = function(method, url) {
				  var xhr = new XMLHttpRequest();
				  if ("withCredentials" in xhr) {
				    // Most browsers.
				    xhr.open(method, url, false);
				  } else if (typeof XDomainRequest != "undefined") {
				    // IE8 & IE9
				    xhr = new XDomainRequest();
				    xhr.open(method, url);
				    console.log('XDomainRequest')
				  } else {
				    // CORS not supported.
				    xhr = null;
				  }
				  return xhr;
				};

				
				console.log("slctdId isssssssssss"+slctdId);
				
			var url="https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/items"+"('"+slctdId+"')";
					
			   console.log('url',url)
				
				var method = 'PATCH';
				var xhr = createCORSRequest(method, url);

				xhr.onload = function() {
					AddHistory(slctdId,slctdFileName,sessionUserId,"Move")
					sap.ui.commons.MessageBox.alert("Moved Sucessfully");
					
				};

				xhr.onerror = function() {
				  // Error code goes here.
					sap.ui.commons.MessageBox.alert("Failed");
				};
               var Data = {
               		  parentReference: {
               			
               			id: parentchildrootitemid}
               			    
               			}           
              
			   xhr.setRequestHeader('Authorization', 'bearer '+accesstoken);
               xhr.setRequestHeader('Content-Type','application/json')
               xhr.setRequestHeader('Prefer','respond-async' )
               
               xhr.send(JSON.stringify(Data));
	
		}
		
		// Move the Selected file to Folder
		function CopyFileToFolder(){
	           
			var headers  = {'Access-Control-Allow-Origin':'*'};
			
			var createCORSRequest = function(method, url) {
				  var xhr = new XMLHttpRequest();
				  if ("withCredentials" in xhr) {
				    // Most browsers.
				    xhr.open(method, url, false);
				  } else if (typeof XDomainRequest != "undefined") {
				    // IE8 & IE9
				    xhr = new XDomainRequest();
				    xhr.open(method, url);
				    console.log('XDomainRequest')
				  } else {
				    // CORS not supported.
				    xhr = null;
				  }
				  return xhr;
				};

				
				console.log("slctdId isssssssssss"+slctdId);
				
			var url="https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/items"+"('"+slctdId+"')/action.copy";
					
			   console.log('url',url)
				
				var method = 'POST';
				var xhr = createCORSRequest(method, url);

				xhr.onload = function() {
					AddHistory(slctdId,slctdFileName,sessionUserId,"Copy")
					sap.ui.commons.MessageBox.alert("Copy Sucessfully");
					
					
				};

				xhr.onerror = function() {
				  // Error code goes here.
					sap.ui.commons.MessageBox.alert("Failed");
				};
               var Data = {
               		  parentReference: {
               			
               			id: parentchildrootitemid},
               			name:slctdFileName
               			    
               			}           
              
			   xhr.setRequestHeader('Authorization', 'bearer '+accesstoken);
               xhr.setRequestHeader('Content-Type','application/json')
               xhr.setRequestHeader('Prefer','respond-async' )
               
               xhr.send(JSON.stringify(Data));
	
		}
		
		// Sign Request for Documents
		function RequestforSign(){
			
			
			
			 console.log("RecepientEmailTF.getValue() issssssss"+RecepientEmailTF.getValue());
			 console.log("RecepientNameTF.getValue() issssssss"+RecepientNameTF.getValue());
			
			
			console.log("slctddownloadid issssssssssss"+slctddownloadurl);
			
			var spliturl=slctddownloadurl.split("?");
			/* made changes in the servletvar splittedurl=spliturl[1].split("&");
			
			var guestaccesstoken=splittedurl[0].split("=")
			var finalguestaccesstoken=guestaccesstoken[1];
			console.log(finalguestaccesstoken);
			
			var docid=splittedurl[1].split("=")
			var finaldocid=docid[1];
			console.log(finaldocid);
			
			var expiration=splittedurl[2].split("=")
			var finalexpiration=expiration[1];
			console.log(finalexpiration);
			
			var userid=splittedurl[3].split("=")
			var finaluserid=userid[1];
			console.log(finaluserid);
			
			
			*/
			var filename=slctdFileName;
			
			console.log("filename issssssssss"+filename);
			
			var filenamesplit=filename.split(".");
			var finalfilename=filenamesplit[0];
			console.log("final   filename issssssssss"+finalfilename);
			
		var fileextension=filenamesplit[1];
			
		console.log("final   fileextension issssssssss"+fileextension);
			

     	//  var uri1="https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/docuSign?guestAccessToken="+finalguestaccesstoken+"&docid="+finaldocid+"&expiration="+finalexpiration+"&userid="+finaluserid+""
			 var uri1="https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/docuSign/"+spliturl[1];
	       var url=uri1
	       console.log("url isssssssssss"+url);
 
    $.ajax({
            url : url,
            type: "POST",
            //cache: false,
            //crossDomain: true,
            async:false,
            /*
            headers: { 
                Accept : "text/plain; charset=utf-8",
                "Content-Type": "text/plain; charset=utf-8",
                "Access-Control-Allow-Origin": "*"
            },
            */
            beforeSend : function(data) {
					sap.ui.core.BusyIndicator.show(0);
				},
				complete : function(data) {
					sap.ui.core.BusyIndicator.hide();
				},
            success : function(myTxt) {
                  console.log(myTxt);
                  //alert(myTxt);
                  
                  
              	var base64data=myTxt;
  			 
  			 console.log("final base64data"+base64data);
  			 
  				var headers = {"X-DocuSign-Authentication": "{\"Username\":\"ravirajesh0106@gmail.com\",\"Password\":\"K_rajesh92\",\"IntegratorKey\":\"7e2f04b1-e5fb-43bb-bdfd-3db14dd33233\"}",
  						"Access-Control-Allow-Origin": "https://jwxb58cb6644.us1.hana.ondemand.com",
  						"Access-Control-Allow-Credentials": true,
  						"Access-Control-Allow-Methods": "POST,GET,OPTIONS",
  						"Access-Control-Allow-Headers": "Origin,X-Requested-With"
  						//"Content-Disposition": "form-data"	
  							//form-data
  				
  				}
  				
  				var data={"emailSubject": "Please Sign the document",
  						"emailBlurb": "Read the document",
  						"recipients": {
  							"signers": [{
  								"email": RecepientEmailTF.getValue(),
  								"name": RecepientNameTF.getValue(),
  								"recipientId": "2",
  								"routingOrder": "2",
  									"tabs": {
  										    /*"signHereTabs": [{
  										        "xPosition": "50",
  										        "yPosition": "10",
  										        "documentId": "2",
  										        "pageNumber": "1"
  										    }]*/
  										}
  							}]
  						},
  						"documents": [{
  							"documentId": "2",
  							"name": filename,
  							//"documentBase64":base64data,
  							"documentBase64":base64data,
  							"fileExtension": fileextension
  							
  							
  						}],
  						"status": "Sent"
  							}
  				
  				
  				$.ajax({
  					type : "POST",
  					url : "https://demo.docusign.net/restapi/v2/accounts/1938567/envelopes",
  					headers:headers,
  					contentType : "application/json",
  					//Accept: "application/json",
  					data : JSON.stringify(data),
  					crossDomain: true,
  					//dataType : "json",
  					async:false,
  					beforeSend : function(data) {
  						sap.ui.core.BusyIndicator.show(0);
  					},
  					complete : function(data) {
  						sap.ui.core.BusyIndicator.hide();
  					},
  					success : function(datavalue) {
  						console.log("data",datavalue);
  						
  						mbox("Information","Success","Sent Successfully");
  						
  						console.log("envelope id isssssss"+datavalue.envelopeId)
  						console.log("statusDateTime id isssssss"+datavalue.statusDateTime)
  						AddDocusignHistory(datavalue.envelopeId,datavalue.statusDateTime)
  						RecepientEmailTF.setValue("");
  						RecepientNameTF.setValue("");
  						
  	                },error : function(response) {
  						console.log("Request Failed==>",response);
  						mbox("ERROR","Failed!","Failed... Please try again");
  						
  								}
  					});
       
            },
            error : function(jqXHR, textStatus, errorThrown) {
                  if (jqXHR.responseText == undefined) {
                        console.log('undefined value from server');
                  } else {
                        console.log(jqXHR.responseText);
                  }
            }
      });

       
			
		}
		
		//Docusign document upload to Onedrive
		function callOnedriveupload(envelopeid){
			

	      	  var uri1="https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/docuSignOneDriveUpload?envelopeId="+envelopeid+"";

			
			$.ajax({
				type : "POST",
				url : uri1,
				contentType : "application/json",
				//data : JSON.stringify(json),
				//dataType : "binary",
				async:false,
				beforeSend : function(data) {
					sap.ui.core.BusyIndicator.show(0);
				},
				complete : function(data) {
					sap.ui.core.BusyIndicator.hide();
				},
				success : function(datavalue) {
					
					
					console.log("Successssss");
					var datavalueparse = JSON.parse(datavalue)
					console.log("data",datavalueparse);
					base64ToArrayBuffer(datavalueparse)
					
					
                },error : function(response) {
					console.log("Request Failed==>",response);
					
							}
				});
			
		
			
		}
		
 function base64ToArrayBuffer(base64) {
	
	 
	 /*
	  var binary_string =  window.atob(base64);
			    var len = binary_string.length;
			    var bytes = new Uint8Array( len );
			    for (var i = 0; i < len; i++)        {
			        bytes[i] = binary_string.charCodeAt(i);
			    } 
	  */
			    		var bytes = new Uint8Array( base64 );
			    		
			    		console.log("bytes",bytes);

			    		uploadfiledocsignfolder(bytes)
			    		
			  
			    uploadfiledocsignfolder(bytes)
			    StatussetLabel.setText("");
			    ViewSignedDocButton.setEnabled(false);
			    	
		 }
		
		// Add History to DocumentSignHistory Table 
		function AddDocusignHistory(envelopeId,statusDateTime)
		{
			var obj={};		
			var date=statusDateTime.split("T");
			
			var json={};
			//obj.DocumentId=slctdId
			obj.DocusignEnvelopeId=envelopeId
			obj.DocumentName=slctdFileName
			obj.SignatureRequesteddate=date[0]
			obj.SignatureRequestedfrom=RecepientNameTF.getValue()
			obj.DocuFileId=slctdId;
			
			//obj.UserID=userid
			//obj.Action=actionname
			//console.log(obj.DocumentId+""+obj.DocumentName+""+obj.UserID+""+obj.Action);
			console.log(obj.DocumentName+""+obj.DocusignEnvelopeId+""+obj.SignatureRequestedfrom+""+obj.SignatureRequesteddate);
			json.Entity="DocusignHistory";
			json.EntityObject=obj;
			json.schemaName = schemaPackName;
			json.cdsName = cdsName;
			$.ajax({
				type : "POST",
				url : "/"+schemaPackName+"/xsds/DMS/AddDocusignHistory.xsjs",
				contentType : "application/json",
				data : JSON.stringify(json),
				dataType : "json",
				async:false,
				beforeSend : function(data) {
					sap.ui.core.BusyIndicator.show(0);
				},
				complete : function(data) {
					sap.ui.core.BusyIndicator.hide();
				},
				success : function(datavalue) {
					console.log("data",datavalue);
					
					console.log("Successssss");
					
					
                },error : function(response) {
					console.log("Request Failed==>",response);
					
							}
				});
			
		
		
		
		
		
		}
		
		// Open Dialog to create New Documents
		function DialogOpen()
		{
			DataTypeDialog.removeAllContent();
			DataTypeDialog.removeAllButtons();
			DataTypeDialogLayout.removeAllRows();
			DataTypeDialogLayout.createRow(DataType,DataTypeCombo);
			DataTypeDialogLayout.createRow(FileType,FileTypeCombo);
			DataTypeDialogLayout.createRow(OnlineDocName,OnlineDocTF);
			DataTypeDialogLayout.createRow(createbutton);
			DataTypeDialog.addContent(DataTypeDialogLayout);
			DataTypeDialog.setTitle("Create Document")
			DataTypeDialog.open();
			DataTypeDialog.setModal(true);
		}
		
		// Open Dialog to Share Doc to Email Id
		function ShareDialogOpen()
		{
			DataTypeDialog.removeAllContent();
			DataTypeDialog.removeAllButtons();
			DataTypeDialogLayout.removeAllRows();
			DataTypeDialogLayout.createRow(EmailTFlabel,EmailTF);
			DataTypeDialogLayout.createRow(SentSharebutton);
			DataTypeDialog.addContent(DataTypeDialogLayout);
			DataTypeDialog.setTitle("Enter Email ID")
			DataTypeDialog.open();
			DataTypeDialog.setModal(true);
		}
		
		// Open Dialog to Mov Doc File
		function MoveDialogOpen()
		{
			folderMoveCopyDialog.removeAllContent();
			folderMoveCopyDialog.removeAllButtons();
			DataTypeDialogLayout.removeAllRows();
			OnlineDocumentsCopyMoveTree.destroyNodes();
		    var repoclone =  sap.ui.getCore().byId("_OnlineDocuments");
		    OnlineDocumentsCopyMoveTree.addNode(repoclone.clone("Clone"));
		    //DataTypeDialogLayout.createRow(OnlineDocumentsCopyMoveTree);
		    //DataTypeDialogLayout.createRow(MoveSubmitbutton);
		    folderMoveCopyDialog.addContent(OnlineDocumentsCopyMoveTree);
		    folderMoveCopyDialog.addButton(MoveSubmitbutton);
		    folderMoveCopyDialog.setTitle("Move");
		    folderMoveCopyDialog.open();
		    folderMoveCopyDialog.setModal(true);
			
		}
		
		// Open Dialog to Copy Doc File
		function CopyDialogOpen()
		{
			folderMoveCopyDialog.removeAllContent();
			folderMoveCopyDialog.removeAllButtons();
			DataTypeDialogLayout.removeAllRows();
			OnlineDocumentsCopyMoveTree.destroyNodes();
		    var repoclone =  sap.ui.getCore().byId("_OnlineDocuments");
		    OnlineDocumentsCopyMoveTree.addNode(repoclone.clone("Clone"));
		    //DataTypeDialogLayout.createRow(OnlineDocumentsCopyMoveTree);
		    //DataTypeDialogLayout.createRow(CopySubmitbutton);
		    folderMoveCopyDialog.addContent(OnlineDocumentsCopyMoveTree);
		    folderMoveCopyDialog.addButton(CopySubmitbutton);
		    folderMoveCopyDialog.setTitle("Copy");
		    folderMoveCopyDialog.open();
		    folderMoveCopyDialog.setModal(true);
			
		}
		
		// Open Dialog to Share the Folder files
		function PermissionsDialogOpen()
		{
			DataTypeDialog.removeAllContent();
			DataTypeDialog.removeAllButtons();
			DataTypeDialogLayout.removeAllRows();
			DataTypeDialogLayout.createRow(viewCheckbox);
			DataTypeDialogLayout.createRow(UploadCheckbox);
			DataTypeDialogLayout.createRow(downloadCheckbox);
			DataTypeDialog.addContent(DataTypeDialogLayout);
			DataTypeDialog.addButton(CollaborationSubmitbutton);
			DataTypeDialog.setTitle("Permissions")
			DataTypeDialog.open();	
			DataTypeDialog.setModal(true);
		}
		
		// Open Dialog to Sign Documents the Folder files
		function SignDocDialogOpen()
		{
			RecepientEmailTF.setValue("");
			RecepientNameTF.setValue("");
			DataTypeDialog.removeAllContent();
			DataTypeDialog.removeAllButtons();
			DataTypeDialogLayout.removeAllRows();
			DataTypeDialogLayout.createRow(RecepientEmailLabel,RecepientEmailTF);
			DataTypeDialogLayout.createRow(RecepientNameLabel,RecepientNameTF);
			DataTypeDialog.addContent(DataTypeDialogLayout);
			DataTypeDialog.addButton(Esignaturebutton);
			DataTypeDialog.setTitle("Request for Signature")
			DataTypeDialog.open();				
		}
		
		function buttonrefresh()
		{
			
			Viewbutton.setEnabled(false);
			Sharebutton.setEnabled(false);
			Downloadbutton.setEnabled(false);
			historybutton.setEnabled(false);
			deletebutton.setEnabled(false);			
			Editbutton.setEnabled(false);
			Movebutton.setEnabled(false);
			Copybutton.setEnabled(false);
			Collaborationbutton.setEnabled(false);
			Signbutton.setEnabled(false);
			attachTable.setSelectedIndex(-1);
			oSearch.setValue("");
			StatussetLabel.setText("");
		    ViewSignedDocButton.setEnabled(false);
		    DocumentHistoryTable.setSelectedIndex(-1);
		    DocusignHistoryTable.setSelectedIndex(-1);
		    DataTypeDialog.setModal(true);
			
		}
		// After confirmation delete the document
		function fnCallbackConfirm(bResult)
		{
			if(bResult)
				{
				 getitemmetadata()
				 DeleteFolder()				 
				 getUploadeddoc()
				 AddHistory(slctdId,slctdFileName,sessionUserId,"Delete")
				 
				}
		}
	
		
        
		attachTable = new sap.ui.table.DataTable({
			title: "Attachments",
			visibleRowCount : 6,
			selectionMode : sap.ui.table.SelectionMode.Single,
			editable : false
		});
		
		OnlineDocumentsAttachmentCell = new sap.ui.commons.layout.MatrixLayoutCell();
		OnlineDocumentsAttachmentCell.setColSpan(6);
		
		var OnlineDocumentsAttachmentLayout = new sap.ui.commons.layout.MatrixLayout({
			
			layoutFixed : true,
			width : '1110px',
			columns : 5,
			widths : [ '200px', '250px', '240px','150px','270px']
		});
		
		ServerResponse = new sap.ui.commons.TextView({
			design : sap.ui.commons.TextViewDesign.H5
		});
		
		 attachemntsCols = {
					"cols1" : [
							{
								"ColumnName" : "File Name",
								"BindingAttribute" : "FileName",
								"width": "130px"
							},{
								"ColumnName" : "File Type",
								"BindingAttribute" : "FileType",
								"width": "130px"
							},{
								"ColumnName" : "ID",
								"BindingAttribute" : "AttachmentID",
								"width": "130px"
							},
							{
							"ColumnName" : "DownloadURL",
							"BindingAttribute" : "DownloadURLID",
							"width": "130px"
						},
						{
							"ColumnName" : "File Size",
							"BindingAttribute" : "size",
							"width": "130px"
						}
						]
				};
		
        attachTable.attachRowSelect(function(event) {
        	
        	
        	
        DocumentHistoryTable.unbindRows();
        //DocumentHistoryTable.clearSelection();	
         
        	
   		 var selectedRowIndex   =  event.getParameter("rowContext");
   		 
   		 if(selectedRowIndex!= null)
   			 {
   			 	slctdFileName          =  selectedRowIndex.getProperty("FileName", selectedRowIndex);
   			 	slctdFileType         =  selectedRowIndex.getProperty("FileType", selectedRowIndex);
   			 	slctdId =  selectedRowIndex.getProperty("AttachmentID", selectedRowIndex);
   			 	slctddownloadurl = selectedRowIndex.getProperty("DownloadURLID", selectedRowIndex);
   			 dashboardlabel.setText(slctdFileName);
   			 historydocid = slctdId;
   			
   			 dashboardhtml
 			.setContent('<div>'
                  + '<object width="800px" height="250px" type="text/html" data="com/atachi/base/analytics/OnlineDocPieChart.html?docid='+historydocid+'">'
                  + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
                  + '</object>' + '</div>'
           );
   			if(!busytimer)
   				{
   				busytimer = true;
   				var mydocumentreadystate =	setInterval(function() {
   					
   					if(window.frames.length>0)
   							{
   								console.log('window',window.frames[0].document.readyState);
   								sap.ui.core.BusyIndicator.show(0);
   								if(window.frames[0].document.readyState==="complete")
   									{
   										sap.ui.core.BusyIndicator.hide();							
   										clearInterval(mydocumentreadystate);
   										busytimer = false;
   									
   									}
   								
   							}	
   				
   				},100);
   				
   				}
			

      
   				console.log('slctdFileName',slctdFileName)
   			 	console.log('slctdFileType',slctdFileType)
   			 	console.log('slctdId',slctdId)
   			 	console.log('slctddownloadid',slctddownloadurl)
   			 
   			 }
   		 
   		 
 
   		 var data               =  attachTable.getModel();
   		//var index = attachTable.getContextByIndex(attachTable.getSelectedIndex());
		if(attachTable.getSelectedIndex()>-1){
			
			Viewbutton.setEnabled(true);
			Sharebutton.setEnabled(true);
			Downloadbutton.setEnabled(true);
			historybutton.setEnabled(true);
			deletebutton.setEnabled(true);
			Movebutton.setEnabled(true);
			Copybutton.setEnabled(true);
			Signbutton.setEnabled(true);
			if(slctdFileName.indexOf(".doc")>0 || slctdFileName.indexOf(".xls")>0 || slctdFileName.indexOf(".ppt")>0)
				{
					Editbutton.setEnabled(true);
				}
				
			else
				{
					Editbutton.setEnabled(false);
					if(slctdFileName.indexOf(".pdf")<0)
						Viewbutton.setEnabled(false);
				}
			
   		 }
		// Show data for the Selected Id	
			historybutton.firePress();
			addDocumentSignHistory();
  	     });
        
        DocusignHistoryTable.attachRowSelect(function(event) {
            
	       var envelopesdata = null;
        	SavesetLabel.setText("");
        	ViewSignedDocButton.setEnabled(false);        	
        	
        	
        	
      		 var selectedRowIndex   =  event.getParameter("rowContext");
      		 
      		envelopeid          =  selectedRowIndex.getProperty("DocusignEnvelopeId", selectedRowIndex);
     		documentname=selectedRowIndex.getProperty("DocumentName", selectedRowIndex);
     	    signrequestedfrom=selectedRowIndex.getProperty("SignatureRequestedfrom", selectedRowIndex);
      		
     		// slctdFileType         =  selectedRowIndex.getProperty("FileType", selectedRowIndex);
     		 //slctdId =  selectedRowIndex.getProperty("AttachmentID", selectedRowIndex);
     		 //slctddownloadurl = selectedRowIndex.getProperty("DownloadURLID", selectedRowIndex);
      			
     		 console.log('envelopeid',envelopeid)
     		 console.log('documentname',documentname)
     		 console.log('signrequestedfrom',signrequestedfrom)
     		 //console.log('slctdFileType',slctdFileType)
     		 //console.log('slctdId',slctdId)
     		 //console.log('slctddownloadid',slctddownloadurl)
     		 //addDocumentHistory()
     		 //filename+"SignedBy"+signrequestedfrom+".pdf"
     		 var nameofdoc=documentname.split(".");
     		 var finalnameofdoc=nameofdoc[0];
     		 
     		 
     		var headers = {"X-DocuSign-Authentication": "{\"Username\":\"ravirajesh0106@gmail.com\",\"Password\":\"K_rajesh92\",\"IntegratorKey\":\"7e2f04b1-e5fb-43bb-bdfd-3db14dd33233\"}",
			}
			$.ajax({
				type : "GET",
				url : "https://demo.docusign.net/restapi/v2/accounts/1938567/envelopes?from_date=2016-10-03",//envelopes/4f0564d7-7889-4200-811e-28b91d09f14a/recipients//certificate,,,,,,,,,,,/0107648c-97e2-4ddb-bfdc-f500dfb418cd/documents
				headers:headers,
				//contentType : "application/json",
				Accept: "application/json",
				async:false,
				beforeSend : function(data) {
					sap.ui.core.BusyIndicator.show(0);
				},
				complete : function(data) {
					sap.ui.core.BusyIndicator.hide();
				},
				success : function(envelopedatavalue) {
					console.log("envelopedatavalue",envelopedatavalue);
					envelopesdata = envelopedatavalue.envelopes;
	
                },error : function(response) {
					console.log("Request Failed==>",response);
					
							}
				});
     		
     		 var Envelopefilterdata = envelopesdata.filter(checkEnvelopeId)
     		 
     		 console.log('Envelopefilterdata',Envelopefilterdata)
     		 
     		 StatussetLabel.setText(Envelopefilterdata[0].status);
     		 StatussetLabel.setDesign(sap.ui.commons.LabelDesign.Bold);
     		if(Envelopefilterdata[0].status=="completed"){
				ViewSignedDocButton.setEnabled(true);
			}else{
				ViewSignedDocButton.setEnabled(false);
			}
 
     	     });


   // Check Envelope Filter Data
	function checkEnvelopeId(envelopereturn)
	{
		return envelopereturn.envelopeId == envelopeid;
	}
        // Display History of the Documets
        function addDocumentHistory() 
	    {
        	//DocumentHistoryTable.unbindAggregation();
        	//DocumentHistoryTable.clearSelection();
			var historyData = {};
			historyData.EntityName = "DocumentHistory";	
			historyData.Condition=[{ColumnName : "DocumentId",Value :slctdId}];
			historyData.Projection = {
					DocumentId :true,
					DocumentName : true,
					UserID : true,
					Action : true,
					DateandTime:true,
			};
			historyData.TimeZone    = [{ColumnName :"DateandTime"}];
			historyData.Zone        = ACTIVE_CONFIGURATION_OBJ.TimeZone;
			historyData.schemaName = schemaPackName;
			historyData.cdsName = cdsName;
			$.ajax({
						type : "POST",
						url : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
						contentType : "application/json",
						data : JSON.stringify(historyData),
						dataType : "json",
						async:false,
						beforeSend : function(data) {},complete : function(data) {},success : function(historydata) {
							console.log('historydata',historydata);							
							
							
							var documentHistoryModel = new sap.ui.model.json.JSONModel();
							documentHistoryModel.setData({
								rows : historydata,
								documenthistoryCols : documenthistoryCols
							
							});
							DocumentHistoryTable.setModel(documentHistoryModel);
							DocumentHistoryTable.bindAggregation(
											"columns",
											"/documenthistoryCols/cols",
											function(sId,
													oContext) {
												var textTV = new sap.ui.commons.TextView();
												var bindString = oContext
														.getProperty("BindingAttribute");
												var bindwidth = oContext.getProperty("width");
												return new sap.ui.table.Column(
														sId,
														{
															label : "{ColumnName}",
															template : textTV
																	.bindText(bindString),
															width : bindwidth,
															sortProperty : bindString,
															filterProperty : bindString
														});
											});
							DocumentHistoryTable.bindRows("/rows");
							var DocumentHistoryTableColums = DocumentHistoryTable.getColumns()[0]
							DocumentHistoryTableColums.setVisible(false);

						}
					});
	

	}
        
        // Display Doc Sign History
		
        function addDocumentSignHistory() 
	    {
        	//alert("in addDocumentHistory");
        	
        	DocusignHistoryTable.unbindAggregation();
        	//DocusignHistoryTable.clearSelection();
			var historyData = {};
			historyData.EntityName = "DocusignHistory";	
			//historyData.Condition={};
			historyData.Condition=[{ColumnName : "DocuFileId",Value :slctdId}];
			historyData.Projection = {
					DocumentName :true,
					DocusignEnvelopeId : true,
					SignatureRequestedfrom : true,
					SignatureRequesteddate : true,
					//DateandTime:true,
			};
			historyData.schemaName = schemaPackName;
			historyData.cdsName = cdsName;
			$.ajax({
						type : "POST",
						url : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
						contentType : "application/json",
						data : JSON.stringify(historyData),
						dataType : "json",
						beforeSend : function(data) {},complete : function(data) {},success : function(Data) {
							var documentSignHistoryModel = new sap.ui.model.json.JSONModel();
							documentSignHistoryModel.setData({
								rows : Data,
								documentSignhistoryCols : documentSignhistoryCols
							
							});
							console.log('Checking data ',Data);
							DocusignHistoryTable.setModel(documentSignHistoryModel);
							DocusignHistoryTable.bindAggregation(
											"columns",
											"/documentSignhistoryCols/cols",
											function(sId,
													oContext) {
												var textTV = new sap.ui.commons.TextView();
												var bindString = oContext
														.getProperty("BindingAttribute");
												var bindwidth = oContext.getProperty("width");
												return new sap.ui.table.Column(
														sId,
														{
															label : "{ColumnName}",
															template : textTV
																	.bindText(bindString),
															width : bindwidth,
															sortProperty : bindString,
															filterProperty : bindString
														});
											});
							DocusignHistoryTable.bindRows("/rows");
							var DocSigncolumnobj = DocusignHistoryTable.getColumns()[1];
							DocSigncolumnobj.setVisible(false)

						}
					});
	

	}
        
     // Add History to DocumentHistory Table 
		function AddHistory(historyslctdId,historyslctdFileName,userid,actionname)
		{
				console.log("Innnnnnnnnnnnnn      AddHistory");
			var obj={};	
			var json={};
			obj.DocumentId=historyslctdId
			obj.DocumentName=historyslctdFileName
			obj.UserID=userid
			obj.Action=actionname
			console.log(obj.DocumentId+""+obj.DocumentName+""+obj.UserID+""+obj.Action);
			json.Entity="DocumentHistory";
			json.EntityObject=obj;
			json.schemaName = schemaPackName;
			json.cdsName = cdsName;
			$.ajax({
				type : "POST",
				url : "/"+schemaPackName+"/xsds/DMS/AddDocumentHistory.xsjs",
				contentType : "application/json",
				data : JSON.stringify(json),
				dataType : "json",
				async:false,
				beforeSend : function(data) {
					//sap.ui.core.BusyIndicator.show(0);
				},
				complete : function(data) {
					//sap.ui.core.BusyIndicator.hide();
				},
				success : function(datavalue) {
					console.log("data",datavalue);
					
					
					
					
                },error : function(response) {
					console.log("Request Failed==>",response);
					
							}
				});
				
		} 
		// Upload files drag and drop 
		
		$(document).on("dragover", function(event) {
            event.preventDefault();  
            event.stopPropagation();
            $(this).addClass('dragging');
            console.log('dragenter1', event.target);
        });

        $(document).on("dragleave", function(event) {
            event.preventDefault();  
            event.stopPropagation();
            $(this).removeClass('dragging');
            
            console.log('dragleave1', event.target);
        });
		
		$(document).on("drop", function(event) {
        	if(event.originalEvent.dataTransfer){
        		 if(event.originalEvent.dataTransfer.files.length) {
        			 event.preventDefault();  
        	            event.stopPropagation();
        	            console.log('files',event.originalEvent.dataTransfer.files)
        	            getquotamemorydata()
        	            uploadfiledoc(event.originalEvent.dataTransfer.files)
        		 }
        	}
           
            
            //var files = event.target.files;
            //var files = event.dataTransfer.files;
            //alert(files);
        });
		
		
	function AddDMSCollaborator()
	{
		
		$.ajax({
            //url: "https://atachisystemssanjose-my.sharepoint.com/personal/mekala_atachisystems_com/_layouts/15/guestaccess.aspx?guestaccesstoken=DL4fgTkpCaL5SKOhX3TSDfegKt%2baAz4aOZZU%2f4SvAlE%3d&docid=01ca093911e0b45d4bfeb9523726462eb&rev=1",
            url:"https://atachisystemssanjose-my.sharepoint.com/_api/v2.0/me/drive/items"+"('"+parentchildrootitemid+"')",
            headers:{Authorization:'Bearer '+accesstoken},
            type: "GET",
           
            async: false
        }).complete(function ( DMSitemmetadata ) {
        	var DMSitemmetadatajson = JSON.parse(DMSitemmetadata.responseText);
        	var Permissions = "";
        	var obj={};	
    		var json={};
    		obj.FolderName=DMSitemmetadatajson.parentReference.path;
    		obj.FolderId=DMSitemmetadatajson.id
    		obj.OwnerName=DMSitemmetadatajson.createdBy.user.displayName;
    		obj.CollaboratorName=sessionUserId
    		obj.InvitationSentDate=new Date();
    		if(viewCheckbox.getChecked())
    			Permissions += "View;"
    		if(UploadCheckbox.getChecked())
    	    	Permissions += "Upload;"
    	   	if(downloadCheckbox.getChecked())
    	    	Permissions += "Download;"				
    		obj.Permissions=Permissions
    		json.Entity="DMSCollaboration";
    		json.EntityObject=obj;
    		console.log('obj',obj)
    		json.schemaName = schemaPackName;
    		json.cdsName = cdsName;
    			$.ajax({
    				type : "POST",
    				url : "/"+schemaPackName+"/xsds/DMS/AddDMSCollaborationHistory.xsjs",
    				contentType : "application/json",
    				data : JSON.stringify(json),
    				dataType : "json",
    				async:false,
    				beforeSend : function(data) {
    					sap.ui.core.BusyIndicator.show(0);
    				},
    				complete : function(data) {
    					sap.ui.core.BusyIndicator.hide();
    				},
    				success : function(datavalue) {
    					console.log("data",datavalue);
   
            },error : function(response) {
    			console.log("Request Failed==>",response);
    			
    					}
    		});	
        		
        	
		     // Log the JSON varresponse to prove this worked 
		     
		    
	 });
	
		
		

	}
	

	// -- Indicate the busy Indicator while loading the dashboard display
	
	dashboardhtml.addDelegate({
		onAfterRendering: function() {
			
			console.log("starts");
			sap.ui.core.BusyIndicator.show(0);
		
			if(!busytimer)
				{
				
				console.log("exploretimerstarts",busytimer)
				busytimer = true;
				var mydocumentreadystate =	setInterval(function() {
					
					if(window.frames.length>0)
							{
								console.log('window',window.frames[0].document.readyState);
								if(window.frames[0].document.readyState==="complete")
									{
										sap.ui.core.BusyIndicator.hide();							
										clearInterval(mydocumentreadystate);
										busytimer = false;
									}
								
							}	
				
				},100);
				}
			
			
	
			
		
		}
	});

     function exploreNodeView(oControlEvent) 
     {
    	
    	console.log('rootfncalling') 
    	 uploadButton.setEnabled(true);
    	 Newbutton.setEnabled(true);
    	 Collaborationbutton.setEnabled(false);
    	 buttonrefresh()
    	 dashboardhtml
			.setContent('<div>'
                 + '<object width="800px" height="250px" type="text/html" data="com/atachi/base/analytics/OnlineDocPieChart.html?docid=null">'
                 + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
                 + '</object>' + '</div>'
          );
    	 
    
    	repoNode.destroyNodes();
    	DMScontentpanel.setTitle(new sap.ui.core.Title({
			text : 	 oControlEvent.getSource().getText()
		}));
    	var selectedrootFolderPath = oControlEvent.getSource().getId();
    	console.log('selectedrootFolderPath',selectedrootFolderPath);
      	onlinedocumentsnodecontrol = sap.ui.getCore().byId(selectedrootFolderPath)
    	OnlineAttachmentLayout.removeAllRows();
    	OnlineDocumentsAttachmentLayout.removeAllRows();
    	OnlineDocumentsLayout.removeAllRows();
        //OnlineDocumentsAttachmentLayout.createRow(uploadLabel,oFileUploader);
        //OnlineDocumentsAttachmentLayout.createRow(EmailTFlabel,EmailTF);
        OnlineAttachmentLayout.createRow(Newbutton,Viewbutton,Editbutton,Sharebutton,Downloadbutton,uploadButton,deletebutton,Movebutton,Copybutton,Signbutton)
        OnlineAttachmentCell.addContent(OnlineAttachmentLayout);
        OnlineDocumentsAttachmentLayout.createRow(OnlineAttachmentCell);
        // dashboard layout
        dashboardlayout.createRow(dashboardhtml);
        odashboardCell.addContent(dashboardlayout);
        OnlineDocumentsAttachmentLayout.createRow("",dashboardlabel);
        OnlineDocumentsAttachmentLayout.createRow("",odashboardCell);       
        OnlineDocumentsAttachmentLayout.createRow(searchLabel,oSearch);
        OnlineDocumentsAttachmentLayout.createRow(FileAttachLabel,"","","",Refreshbutton);
        OnlineDocumentsAttachmentCell.addContent(OnlineDocumentsAttachmentLayout);
		OnlineDocumentsLayout.createRow(OnlineDocumentsAttachmentCell);	
		
		//OnlineDocumentsLayout.createRow("Files Attached:","","","",Refreshbutton);			
    
		attachCell = new sap.ui.commons.layout.MatrixLayoutCell();
		attachCell.setColSpan(6);
		attachCell.addContent(attachTable);
		
		documentattachCell = new sap.ui.commons.layout.MatrixLayoutCell();
		documentattachCell.setColSpan(6);
		documentattachCell.addContent(DocumentHistoryTable);
		
		SigndocumentattachCell = new sap.ui.commons.layout.MatrixLayoutCell();
		SigndocumentattachCell.setColSpan(6);
		SigndocumentattachCell.addContent(DocusignHistoryTable);
		
		
		OnlineDocumentsLayout.createRow(attachCell);
		OnlineDocumentsLayout.createRow("","");
		OnlineDocumentsLayout.createRow("","");
		OnlineDocumentsLayout.createRow("","",oTextView);
		OnlineDocumentsLayout.createRow("","");
		OnlineDocumentsLayout.createRow("","");
		OnlineDocumentsLayout.createRow(documentattachCell);
		OnlineDocumentsLayout.createRow(SigndocumentattachCell);
		OnlineDocumentsLayout.createRow(StatusLabel,StatussetLabel,ViewSignedDocButton);
		OnlineDocumentsLayout.createRow(SavesetLabel);
		
		
		//OpenKepwareBrowse()
		//OpenKepwareDataRead()
		
		//getaccesstoken()
		
		
		//getUploadeddoc()
		SearchrootFileData()
		
     }
     
    
    	var OnlineDocumentsTreeLayout = new sap.ui.layout.VerticalLayout({width: "195px"});
 		var OnlineDocumentsTree = new sap.ui.commons.Tree({
 	    });
 		OnlineDocumentsTree.setShowHeader(false);
 		OnlineDocumentsTree.setWidth("190px");
 		OnlineDocumentsTree.setShowHeaderIcons(true);
 		OnlineDocumentsTree.setShowHorizontalScrollbar(false);
 		OnlineDocumentsTree.destroyNodes();
 		
 		var OnlineDocumentsCopyMoveTree = new sap.ui.commons.Tree({
 	    });
 		OnlineDocumentsCopyMoveTree.setShowHeader(false);
 		OnlineDocumentsCopyMoveTree.setWidth("190px");
 		OnlineDocumentsCopyMoveTree.setShowHeaderIcons(true);
 		OnlineDocumentsCopyMoveTree.setShowHorizontalScrollbar(false);
 		OnlineDocumentsCopyMoveTree.destroyNodes();
 		
 		var OnlineDocumentsTreeCell = new sap.ui.commons.layout.MatrixLayoutCell();
		  var DMScontentCell = new sap.ui.commons.layout.MatrixLayoutCell();
	    
	    var OnlineDocumentsTreePanel = new sap.ui.commons.Panel();
	    OnlineDocumentsTreePanel.setTitle(new sap.ui.core.Title(
	            {text: "Online Documents Objects"}));
	    
	    var DMScontentpanel = new sap.ui.commons.Panel({
	    	height:"500px"
	    });
	    DMScontentpanel.setTitle(new sap.ui.core.Title({
			text : "Explorer"	 
		}));
	    
	    var OnlineDocumentsMainCell = new sap.ui.commons.layout.MatrixLayoutCell();
	    OnlineDocumentsMainCell.setVAlign(sap.ui.commons.layout.VAlign.Top);
 	    
 	    var repoNode = new sap.ui.commons.TreeNode("_OnlineDocuments",{
 			icon:"images/database.png",
 	            text: "Repository", 
 	            expanded: true,
 	            selected: function(oControlEvent)
 	            {
 	            	if(!folderMoveCopyDialog.isOpen())
 	            		//getauthorizeaccesstoken()
 	            		Checkaccesstoken()
 	            		getaccesstoken()
 	            		if(accesstokensuccess)
 	            			{
 	            				exploreNodeView(oControlEvent)
 	            			
 	            			}
 	            			
 	            	
 	            } 
 	            	
 	            });
 	   
 	    
 	    
 	    OnlineDocumentsTree.addNode(repoNode);
 	    OnlineDocumentsTree.collapseAll();
 	    OnlineDocumentsTreeLayout.addContent(OnlineDocumentsTree);
 	    OnlineDocumentsTreePanel.addContent(OnlineDocumentsTreeLayout);
 	    OnlineDocumentsTreePanel.setHeight("500px");
 	    OnlineDocumentsTreeCell.addContent(OnlineDocumentsTreePanel);
 	    DMScontentpanel.addContent(OnlineDocumentsLayout);
 	    DMScontentCell.addContent(DMScontentpanel);
 	    OnlineDocumentsMainLayout.createRow(OnlineDocumentsTreeCell,DMScontentCell);
    	 
    
		
		return OnlineDocumentsMainLayout;
		
		}
	catch (exception) {
		sap.ui.commons.MessageBox.show("Please contact Development Team with snapshot and Exception Details=" + exception.message, "ERROR", "Unknown exception while loading Standard Transactions");
	} finally {

	}
	
	}
	
});


