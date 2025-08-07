sap.ui.jsview("com.atachi.base.designer.work_instructions.workIns_modification", {
    		getControllerName: function() {
    			return "com.atachi.base.designer.work_instructions.workIns_modification";
    		},
    createContent: function(oController) {
		        var workInsNameCombo 		= null;
		        var workInsNameComboLebel 	= null;
		        var workInsDescLabel 		= null;
		        var workInsDescTF 			= null;
		        var freeTextAreaLabel 		= null;
		        var freeTextAreaBox 		= null;
		        var isFreeTextLabel 		= null;
		        var isFreeTextCheckBox 		= null;
		        var workInsTypeLabel 		= null;
		        var workInsTypeSelect 		= null;
		        var oFileUploader 			= null;
		        var openDialog 				= null;
		        var createWorkInsButton 	= null;
		        var deleteWorkInsButton 	= null;
		        var fileNameTF 				= null;
		        var fileTypeTF 				= null;
		        var type 					= null;
		        var fileData = '';
		        var ReloadCount = 1;
		        var isFileSelected 	= false;
		        var fileLayout 		= new sap.ui.commons.layout.MatrixLayout();
		        var imageCell 		= new sap.ui.commons.layout.MatrixLayoutCell();
		        workInsNameFlag 	= true;
		        workInsDescFlag 	= true;
		        fileNameTFFlag 		= true;
		        
		        var workInsModificationLayout = new sap.ui.commons.layout.MatrixLayout({
		            layoutFixed: true,
		            width: '680px',
		            columns: 5,
		            widths: ['200px', '200px', '150px', '110px', '10px']
		        });
		        
		        createWorkInsComponents();
		        setLayouts();
		        
		        if (objectKeyGlobal != 'Work Instructions') {
		            workInsNameValue = objectKeyGlobal;
		            workInsNameCombo.setValue(workInsNameValue);
		            try {
		                workInsNameCombo.fireChange();
		            } catch (exception) {
		                console.log("Ignore this Message=" + exception.message);
		            }
		            ENTITY_BASED_KEY = {
		                WorkInstructionName: workInsNameValue
		            };
		            oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
		                name: "WorkInstructionName",
		                value: workInsNameValue
		            }));
		        }
		        
		     
		        function createWorkInsComponents() {
		            workInsNameCombo = new sap.ui.commons.ComboBox({
		                change: function() {
		                    workInsNameFlag = false;
		                    var currentValue = this.getValue();
		                    this.setValueState(sap.ui.core.ValueState.Error);
		                    if (currentValue == '') 
		                    	mbox("ERROR", "Work Instruction Name", ValidationMessages.ATA_0016_EMPTY);
		                    else if (currentValue.length > ValidationLimits.ATA_137_WORKINST_WORKINST_NAME_MAX_LENGTH) 
		                    	mbox("ERROR", "Work Instruction Name", ValidationMessages.ATA_0049_WORKINST_NAME_MAX_ERROR);
		                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) 
		                    	mbox("ERROR", "Work Instruction Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
		                    else if (currentValue.charAt("0") == " ") 
		                    	mbox("ERROR", "Work Instruction Name", ValidationMessages.ATA_0016_EMPTY);
		                    else {
		                        this.setValueState(sap.ui.core.ValueState.Success);
		                        workInsNameFlag = true;
		                    }
		                    AttributeSetView = sap.ui.view({
		                        viewName: "com.atachi.base.designer.home.attribute_set_modification",
		                        type: sap.ui.core.mvc.ViewType.JS
		                    });
		                    AttributeSetPanel.removeAllContent();
		                    AttributeSetPanel.addContent(AttributeSetView);
		                }
		            });
		            
		            workInsNameCombo.setEditable(true);
		         
		            workInsNameComboTemplate = new sap.ui.core.ListItem({
		                text: "{distinctWorkIns>WorkInstructionName}"
		            });
		            
		            workInsNameComboLebel = new sap.ui.commons.Label({
		                text	: "Work Instruction Name:",
		                required: true,
		                labelFor: "workInsNameCombo"
		            });
		            
		            
		            workInsDescLabel = new sap.ui.commons.Label({
		                text: "Work Instruction Desc:",
		                labelFor: "workInsDescTF"
		            });
		            workInsTypeLabel = new sap.ui.commons.Label({
		                text: "Work Instruction Type:",
		                labelFor: "workInsTypeCompbo"
		            });
		            isFreeTextLabel = new sap.ui.commons.Label({
		                text: "Free Text Work Instruction :",
		                labelFor: "isFreeTextCheckBox"
		            });
		            isFreeTextCheckBox = new sap.ui.commons.CheckBox({
		                text: "No"
		            });
		            isFreeTextCheckBox.setTooltip("Check the box to enter free text.");
		            freeTextAreaLabel = new sap.ui.commons.Label({
		                text: "Work Instruction Free Text:",
		                labelFor: "freeTextAreaBox"
		            });
		            freeTextAreaBox = new sap.ui.commons.TextArea({
		                width: '400px',
		                height: '80px'
		            });
		            freeTextAreaBox.setTooltip("Enter text description");
		            workInsTypeSelect = new sap.ui.commons.DropdownBox();
		            workInsTypeSelect.setTooltip("Select Work Instruction Type");
		            workInsTypeSelect.addItem(new sap.ui.core.ListItem({
		                text: "DESIGNER"
		            }));
		            workInsTypeSelect.addItem(new sap.ui.core.ListItem({
		                text: "CONFIGURATION"
		            }));
		            workInsTypeSelect.addItem(new sap.ui.core.ListItem({
		                text: "ANALYTICS"
		            }));
		            workInsTypeSelect.addItem(new sap.ui.core.ListItem({
		                text: "ERP"
		            }));
		            workInsTypeSelect.addItem(new sap.ui.core.ListItem({
		                text: "SIMULATION"
		            }));
		            workInsTypeSelect.addItem(new sap.ui.core.ListItem({
		                text: "SHOP FLOOR"
		            }));
		            
		         
		            workInsDescTF = new sap.ui.commons.TextField({
		                change: function() {
		                    workInsDescFlag = false;
		                    var currentValue = this.getValue();
		                    this.setValueState(sap.ui.core.ValueState.Error);
		                    if (currentValue.length > ValidationLimits.ATA_138_WORKINST_WORKINST_DESC_MAX_LENGTH) 
		                    	mbox("ERROR", "Work Instruction Description", ValidationMessages.ATA_0050_WORKINST_DESC_MAX_ERROR);
		               
		                    else if (currentValue.charAt("0") == " ")
		                    	mbox("ERROR", "Work Instruction Description", ValidationMessages.ATA_0016_EMPTY);
		                    else {
		                        this.setValueState(sap.ui.core.ValueState.Success);
		                        workInsDescFlag = true;
		                    }
		                }
		            });
		            workInsDescTF.setTooltip("Enter Work Instruction Description");
		           
		            workInsFileLabel = new sap.ui.commons.Label({
		                text: "Upload File:",
		                labelFor: "oFileUploader"
		            });
		            
		            oFileUploader = new sap.ui.commons.FileUploader({
		                name: "WorkInstruction",
		                maximumFileSize: 300,
		                mimeType: "image,pdf,video/mp4,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword",
		                fileType: "jpg,jpeg,png,gif,txt,doc,docx,pdf,mp4",
		                uploadOnChange: false,
		                multiple: false,
		                
		                uploadUrl: "/"+schemaPackName+"/xsds/designer/FileUploadService.xsjs",
		                fileSizeExceed: function(oEvent) {
		                  
		                    var sName = oEvent.getParameter("fileName");
		                    var fSize = oEvent.getParameter("fileSize");
		                    var fLimit = oFileUploader.getMaximumFileSize();
		                    sap.ui.commons.MessageBox.show("File: " + sName + " is of size " + fSize + " MB which exceeds the file size limit of " + fLimit + " MB.", "ERROR", "File size exceeded");
		                },
		                change: function(oEvent) {
		                    isFileSelected = true;
		                },
		                typeMissmatch: function(oEvent) {
		                
		                    var sName = oEvent.getParameter("fileName");
		                    var sType = oEvent.getParameter("fileType");
		                    var sMimeType = oFileUploader.getMimeType();
		                    if (!sMimeType) {
		                        sMimeType = oFileUploader.getFileType();
		                    }
		                    sap.ui.commons.MessageBox.show("File: " + sName + " is of type " + sType + " .Allowed types are: " + sMimeType + ".", "ERROR", "Wrong File type");
		                },
		            });
		            
		            
		           
		            openDialog = new sap.ui.commons.Button({
		                text: "Show Details",
		                style: sap.ui.commons.ButtonStyle.Accept,
		                press: openDialogBox
		            });
		            
		            createWorkInsButton = new sap.ui.commons.Button({
		                text: "Add / Modify WorkInstruction",
		                style: sap.ui.commons.ButtonStyle.Accept,
		                press: createWorkIns
		            });
		            
		            deleteWorkInsButton = new sap.ui.commons.Button({
		                text: "Remove WorkInstruction",
		                style: sap.ui.commons.ButtonStyle.Accept,
		                press: deleteWorkIns
		            });
		            
		            fileNameLebel = new sap.ui.commons.Label({
		                text: "File Name : ",
		            });
		            
		         
		            fileNameTF = new sap.ui.commons.TextView();
		           
		            fileTypeLebel = new sap.ui.commons.Label({
		                text: "File Type : ",
		            });
		            
		         
		            fileTypeTF = new sap.ui.commons.TextView();
		            isFreeTextCheckBox.attachChange(function() {
		                if (isFreeTextCheckBox.getChecked()) {
		                    isFreeTextCheckBox.setText("Yes");
		                    setFreeTextLayouts();
		                } else {
		                    isFreeTextCheckBox.setText("No");
		                    setLayouts();
		                }
		            });
		            
		            workInsNameCombo.attachChange(function() {
		                selectedWorkInsName = workInsNameCombo.getValue();
		                console.log("selectedCombo-" + selectedWorkInsName);
		                oFileUploader.removeAllParameters();
		                oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
		                    name: "WorkInstructionName",
		                    value: selectedWorkInsName
		                }));
		                var singleWorkInsModel = new sap.ui.model.json.JSONModel();
		                var oAttributeMapData = {};
		                oAttributeMapData.EntityName = "WorkInstruction";
		                oAttributeMapData.Condition = [{
		                    ColumnName: "WorkInstructionName",
		                    Value: selectedWorkInsName
		                }];
		                oAttributeMapData.schemaName = schemaPackName;
		                oAttributeMapData.cdsName    = cdsName;
		                
		                $.ajax({
			                    type		: "POST",
			                    url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
			                    contentType	: "application/json",
			                    data		: JSON.stringify(oAttributeMapData),
			                    dataType	: "json",
			                    beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                    complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                    success		: function(data) {
			                        console.log('singleWorkInsModel data-', data);
			                        if (data.length > 0) {
			                            console.log('singleWorkInsModel-data[0]', data[0]);
			                            singleWorkInsModel.setData({
			                                workInsValues: data[0]
			                            });
			                            fileTypeTF.setText(data[0].FileType);
			                            fileNameTF.setText(data[0].FileName);
			                            if (data[0].IsFreeText == "TRUE") isFreeTextCheckBox.setChecked(true);
			                            else isFreeTextCheckBox.setChecked(false);
			                            console.log("fileType=" + data[0].FileType);
			                            isFreeTextCheckBox.fireChange();
			                        } else {
			                            singleWorkInsModel.setData({
			                                workInsValues: {}
			                            });
			                        }
			                        sap.ui.getCore().setModel(singleWorkInsModel, "singleWorkInsModel");
			                        workInsDescTF.bindValue("singleWorkInsModel>/workInsValues/WorkInstructionDescription");
			                        workInsTypeSelect.bindValue("singleWorkInsModel>/workInsValues/WorkInstructionType");
			                        freeTextAreaBox.bindValue("singleWorkInsModel>/workInsValues/FreeTextArea");
			                        initializeDialogBox();
			                    }
		                 });
		            });
		            ServerResponse = new sap.ui.commons.TextView({
		                design: sap.ui.commons.TextViewDesign.H5
		            });
		        }
		        
		        var videoHtml = new sap.ui.core.HTML();
		        function openDialogBox() {
		            setDialogComponents();
		            console.log("fileDialog setDialogComponents2.");
		        }
		        
		        function initializeDialogBox() {
		            fileDialog = null;
		            fileDialog = new sap.ui.commons.Dialog({
		                closed: function() {
		                    videoHtml.destroy();
		                }
		            });
		            fileDialog.setKeepInWindow(true);
		            fileDialog.setAutoClose(false);
		            fileDialog.setTitle(workInsNameCombo.getValue());
		            fileDialog.setWidth("950px");
		            fileDialog.setHeight("560px");
		            var buttonClose = new sap.ui.commons.Button({
		                text: "Close",
		                press: function(oControlEvent) {
		                    oControlEvent.getSource().getParent().close();
		                    videoHtml.destroy();
		                }
		            });
		            fileDialog.addButton(buttonClose);
		            fileDialog.setDefaultButton(buttonClose);
		            console.log("fileDialog initialized.");
		        }
		        
		        function setDialogComponents() {
		            fileDialog.removeAllContent();
		            fileLayout.removeAllRows();
		            fileDialog.removeContent(fileLayout);
		            fileLayout.createRow("File Name: " + fileNameTF.getText());
		            type = fileTypeTF.getText();
		            console.log("type", type);
		            var workInsName = workInsNameCombo.getValue();
		            console.log('fileTypeTF.getValue()-' + type);
		            var fileService = "/"+schemaPackName+"/xsds/designer/DownloadFileService.xsjs?WorkInsName=" + workInsName + "&ReloadCount=" + (++ReloadCount)+"&schemaName"+schemaPackName+"&cdsName"+cdsName;
		            if (type == 'image/jpeg' || type == 'image/png') {
		                var oImg = new sap.ui.commons.Image({
		                    src: fileService,
		                    alt: workInsName + "_" + fileNameTF.getText(),
		                    tooltip: 'Picture of Contact',
		                    height: '350px',
		                    width: '500px'
		                });
		                imageCell.removeAllContent();
		                imageCell.setColSpan(2);
		                imageCell.addContent(oImg);
		                fileLayout.createRow(imageCell);
		                fileDialog.addContent(fileLayout);
		                oImg.rerender();
		                console.log('image created and placed' + fileService);
		                fileDialog.open();
		            } else if (type == "video/mp4") {
		                fileLayout.removeAllRows();
		                videoHtml = new sap.ui.core.HTML();
		                videoHtml.setContent('<video width="880px" height="440px" controls><source src="' + fileService + '" type="video/mp4"></video>');
		                var html = new sap.ui.core.HTML();
		                html.setContent('<a href="' + fileService + '" download="' + fileNameTF.getText() + '">Download</a>');
		                fileLayout.createRow("File Name: " + fileNameTF.getText(), html);
		                imageCell.removeAllContent();
		                imageCell.setColSpan(2);
		                imageCell.addContent(videoHtml);
		                fileLayout.createRow(imageCell);
		                fileDialog.addContent(fileLayout);
		                fileDialog.open();
		            } else if (type != null && type != "") {
		                var html = new sap.ui.core.HTML();
		                console.log("fileService" + fileService);
		                html.setContent("<a href=" + fileService + " download='" + fileNameTF.getText() + "'>Download Files</a>");
		                fileDialog.setWidth("300px");
		                fileDialog.setHeight("200px");
		                fileLayout.createRow(html);
		                fileDialog.addContent(fileLayout);
		                fileDialog.open();
		            } else {
		                mbox("File Not Found", workInsName, "File was not found,Please try to upload again.");
		            }
		            console.log("fileDialog setDialogComponents1.");
		        }
		        
		        function closeDialog(oControlEvent) {
		            console.log("close Button click");
		            oControlEvent.getSource().getParent().close();
		        }
		        
		        function verifyInputField() {
		            console.log("fileName=", fileNameTF.getText());
		            if (!workInsNameFlag || workInsNameCombo.getValue() == '') {
		                workInsNameCombo.setValueState(sap.ui.core.ValueState.Error);
		                mbox("ERROR", "Work Instruction Name", ValidationMessages.ATA_0016_EMPTY);
		                return false;
		            } else if (!workInsDescTF) {
		                workInsDescTF.setValueState(sap.ui.core.ValueState.Error);
		                return false;
		            }else if (isFreeTextCheckBox.getChecked() && (freeTextAreaBox.getValue() == '' || freeTextAreaBox.getValue() == null)) {
		                mbox("ERROR", "Free Text Area", "This field must not be empty");
		                freeTextAreaBox.setValueState(sap.ui.core.ValueState.Error);
		                return false;
		            }
		            oFileUploader.setValueState(sap.ui.core.ValueState.None);
		            freeTextAreaBox.setValueState(sap.ui.core.ValueState.None);
		            return true;
		        }
		        
		      
		        function downloadfile() {
		            var createJSONData = {};
		            var data = {};
		            var workInsName = workInsNameCombo.getValue();
		            console.log("download123333");
		            data.WorkInstructionName = workInsName;
		            createJSONData.SessionUser = sessionUserId;
		            createJSONData.JSONEntityData = data;
		            createJSONData.KeyData = {
		                WorkInstructionName: workInsName
		            };
		            createJSONData.schemaName = schemaPackName;
		            createJSONData.cdsName    = cdsName;
		            
		            $.ajax({
			                type		: "POST",
			                url			: "/"+schemaPackName+"/xsds/designer/DownloadFileService.xsjs",
			                contentType	: "application/json",
			                data		: JSON.stringify(createJSONData),
			                dataType	: "json",
			                beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                success		: function(data) {
			                    console.log("Result==>", data.FileData);
			                    ServerResponse.setText("File Downloading...");
			                },
			                error: function(response) {
			                    console.log("Request Failed==>", response);
			                    if (response.responseText.indexOf('<html>') == -1) 
			                    	ServerResponse.setText(JSON.stringify(response.responseText));
			                    else ServerResponse.setText("Invalid Service Name");
			                },
		            });
		        }
		        
		        
		        function createWorkIns() {
		            var createJSONData = {};
		            var data 		= {};
		            var workInsName = workInsNameCombo.getValue();
		            objectKeyGlobal = workInsName;
		            if (verifyInputField()) {
		                data.WorkInstructionName = workInsName;
		                data.WorkInstructionDescription = workInsDescTF.getValue();
		                data.WorkInstructionType = workInsTypeSelect.getValue();
		                if (isFreeTextCheckBox.getChecked()) {
		                    data.IsFreeText = "TRUE";
		                    data.FreeTextArea = freeTextAreaBox.getValue();
		                } else {
		                    data.IsFreeText = "FALSE";
		                }
		                createJSONData.EntityName = "WorkInstruction";
		                createJSONData.SessionUser = sessionUserId;
		                createJSONData.JSONEntityData = data;
		                createJSONData.KeyData = {
		                    WorkInstructionName: workInsName
		                };
		                ENTITY_BASED_KEY = createJSONData.KeyData;
		                console.log('In workIns:'+schemaPackName+" : "+cdsName);
		                createJSONData.schemaName = schemaPackName;
		                createJSONData.cdsName    = cdsName;
		                
		                $.ajax({
			                    type		: "POST",
			                    url			: "/"+schemaPackName+"/xsds/designer/WIAddOrUpdateService.xsjs",
			                    contentType	: "application/json",
			                    data		: JSON.stringify(createJSONData),
			                    dataType	: "json",
			                    beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                    complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                    success		: function(response) {
			                        console.log("Result==>", response);
			                        console.log('In workIns 1:');
			                        ServerResponse.setText(response);
			                        refreshWorkInstructions();
			                        console.log('In workIns 2:');
			                        if (!isFreeTextCheckBox.getChecked()) {
			                        	console.log('In workIns 3:');
			        		            oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
			        	                    name: "schemaName",
			        	                    value: schemaPackName
			        	                }));
			        		            oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
			        	                    name: "cdsName",
			        	                    value: cdsName
			        	                }));

			                            oFileUploader.attachUploadComplete(function(oEvent) {
			                                var sResponse = oEvent.getParameter("response");
			                                console.log('In workIns 4:');
			                                console.log("Response=", sResponse);
			                                ServerResponse.setText(sResponse);
			                                console.log('In workIns 5:');
			                                workInsNameCombo.fireChange();
			                                console.log('In workIns 6:');
			                            });
			                            if (isFileSelected) {
			                                ServerResponse.setText(response + ". File uploading...");
			                                oFileUploader.upload();
			                            }
			                        }
			                    }
		                });
		            } else {
		                ServerResponse.setText("Please correct the input fields.");
		            }
		        }
		        
		        // this function is use to refresh WorkInstruction.
		        function refreshWorkInstructions() {
		            var viewData = {};
		            viewData.EntityName = "WorkInstruction";
		            viewData.Projection = {
		                WorkInstructionName: true
		            };
		            viewData.OrderBy = [{
		                ColumnName: "WorkInstructionName",
		                Desc: false
		            }];
		            viewData.schemaName = schemaPackName;
		            viewData.cdsName    = cdsName;

		            $.ajax({
			                type		: "POST",
			                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
			                contentType	: "application/json",
			                data		: JSON.stringify(viewData),
			                dataType	: "json",
			                beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                success		: function(data) {
			                    var workInsModel = new sap.ui.model.json.JSONModel();
			                    workInsModel.setData({
			                        workInsRows: data
			                    });
			                    sap.ui.getCore().setModel(workInsModel, "workInsModel");
			                },
			                error: function(response) {
			                    console.log("Request Failed==>", response);
			                    if (response.responseText.indexOf('<html>') == -1) 
			                    	ServerResponse.setText(JSON.stringify(response.responseText));
			                    else ServerResponse.setText("Invalid Service Name");
			                },
		            });
		        }
		        
		        function deleteWorkIns() {
		            var createJSONData = {};
		            var workInsName = workInsNameCombo.getValue();
		            objectKeyGlobal = workInsName;
		            createJSONData.EntityName = "WorkInstruction";
		            createJSONData.SessionUser = sessionUserId;
		            createJSONData.KeyData = {
		                WorkInstructionName: workInsName
		            };
		            ENTITY_BASED_KEY = createJSONData.KeyData;
		            createJSONData.schemaName = schemaPackName;
		            createJSONData.cdsName    = cdsName;
		            
		            $.ajax({
			                type		: "POST",
			                url			: "/"+schemaPackName+"/xsds/designer/DeleteService.xsjs",
			                contentType	: "application/json",
			                data		: JSON.stringify(createJSONData),
			                dataType	: "json",
			                beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                success		: function(response) {
			                    console.log("Result==>", response);
			                    ServerResponse.setText(JSON.stringify(response));
			                    refreshWorkInstructions();
			                    oFileUploader.setValue("");
			                    workInsDescTF.setValue("");
			                    workInsTypeSelect.setValue("");
			                },
			                error: function(response) {
			                    console.log("Request Failed==>", response);
			                    if (response.responseText.indexOf('<html>') == -1) 
			                    	ServerResponse.setText(JSON.stringify(response.responseText));
			                    else ServerResponse.setText("Invalid Service Name");
			                },
		            });
		        }
		        function setLayouts() {
		            workInsModificationLayout.removeAllRows();
		            workInsModificationLayout.createRow(workInsNameComboLebel, workInsNameCombo);
		            workInsModificationLayout.createRow(workInsDescLabel, workInsDescTF);
		            workInsModificationLayout.createRow(isFreeTextLabel, isFreeTextCheckBox);
		            workInsModificationLayout.createRow(workInsTypeLabel, workInsTypeSelect);
		            FileUploaderMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		            FileUploaderMLC.setColSpan(2);
		            FileUploaderMLC.addContent(oFileUploader);
		            workInsModificationLayout.createRow(workInsFileLabel, FileUploaderMLC, openDialog);
		            workInsModificationLayout.createRow(createWorkInsButton, deleteWorkInsButton);
		            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		            serverResponseMLC.setColSpan(4);
		            serverResponseMLC.addContent(ServerResponse);
		            workInsModificationLayout.createRow(serverResponseMLC);
		        }
		        function setFreeTextLayouts() {
		            workInsModificationLayout.removeAllRows();
		            workInsModificationLayout.createRow(workInsNameComboLebel, workInsNameCombo);
		            workInsModificationLayout.createRow(workInsDescLabel, workInsDescTF);
		            workInsModificationLayout.createRow(isFreeTextLabel, isFreeTextCheckBox);
		            workInsModificationLayout.createRow(workInsTypeLabel, workInsTypeSelect);
		            var freeTextAreaMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		            freeTextAreaMLC.setColSpan(3);
		            freeTextAreaMLC.addContent(freeTextAreaBox);
		            workInsModificationLayout.createRow(freeTextAreaLabel, freeTextAreaMLC);
		            workInsModificationLayout.createRow(createWorkInsButton, deleteWorkInsButton);
		            var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		            serverResponseMLC.setColSpan(4);
		            serverResponseMLC.addContent(ServerResponse);
		            workInsModificationLayout.createRow(serverResponseMLC);
		        }
		        return workInsModificationLayout;
    }
});