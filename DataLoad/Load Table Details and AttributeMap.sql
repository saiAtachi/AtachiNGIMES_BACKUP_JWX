
 
 --The below sql insert statement will insert required values for application into Table,TableColumns,AttributeMap Entities

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('ApplicationUser','1','ApplicationUser',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('UserId','ApplicationUser',1,'UserId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('FirstName','ApplicationUser',1,'FirstName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('LastName','ApplicationUser',1,'LastName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EmailId','ApplicationUser',1,'EmailId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Password','ApplicationUser',1,'Password');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('ModelTransaction','5','ModelTransaction',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('TransactionId','ModelTransaction',1,'TransactionId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('TransactionName','ModelTransaction',1,'TransactionName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('MethodName','ModelTransaction',1,'MethodName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('TransactionTime','ModelTransaction',1,'TransactionTime');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('InputParameters','ModelTransaction',1,'InputParameters');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ChangeDescription','ModelTransaction',1,'ChangeDescription');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ChangedBy','ModelTransaction',1,'ChangedBy');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EntityName','ModelTransaction',1,'EntityName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EntityKey','ModelTransaction',1,'EntityKey');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('AttributeSet','2','AttributeSet',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EntityName','AttributeSet',1,'EntityName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EntityKey','AttributeSet',1,'EntityKey');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('String_1','AttributeSet',1,'String_1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('String_2','AttributeSet',1,'String_2');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('String_3','AttributeSet',1,'String_3');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Integer_1','AttributeSet',1,'Integer_1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Integer_2','AttributeSet',1,'Integer_2');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Integer_3','AttributeSet',1,'Integer_3');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Float_1','AttributeSet',1,'Float_1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Float_2','AttributeSet',1,'Float_2');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Float_3','AttributeSet',1,'Float_3');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Boolean_1','AttributeSet',1,'Boolean_1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Boolean_2','AttributeSet',1,'Boolean_2');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Boolean_3','AttributeSet',1,'Boolean_3');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Binary_1','AttributeSet',1,'Binary_1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Binary_2','AttributeSet',1,'Binary_2');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Binary_3','AttributeSet',1,'Binary_3');




insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Bom','1','Bom',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('BomName','Bom',1,'BomName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('BomRevision','Bom',1,'BomRevision');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Source','Bom',1,'Source');

 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('BomItem','1','BomItem',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('BomItemName','BomItem',1,'BomItemName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PartKey/PartName','BomItem',1,'PartName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AlternatePartKey/PartName','BomItem',1,'AlternatePartKey/PartName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('WorkflowKey/WorkflowName','BomItem',1,'WorkflowKey/WorkflowName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('WorkflowStepKey/SourceName','BomItem',1,'WorkflowStepKey/SourceName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('BomKey/BomName','BomItem',1,'BomKey/BomName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PlannedQty','BomItem',1,'PlannedQty');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Level','BomItem',1,'Level');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Sequence','BomItem',1,'Sequence');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Pbom','1','Pbom',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PbomName','Pbom',1,'PbomName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PbomRevision','Pbom',1,'PbomRevision');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Source','Pbom',1,'Source');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Project','1','Project',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ProjectName','Project',1,'ProjectName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Description','Project',1,'Description');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('CustomerName','Project',1,'CustomerName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AddressType','Project',1,'AddressType');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('StartDate','Project',1,'StartDate');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('CloseDate','Project',1,'CloseDate');




 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('PbomItem','1','PbomItem',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PbomItemName','PbomItem',1,'PbomItemName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PartKey/PackingMaterialName','PbomItem',1,'PartKey/PackingMaterialName');
!--insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AlternatePartKey/PartName','PbomItem',1,'AlternatePartKey/PartName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('WorkflowKey/WorkflowName','PbomItem',1,'WorkflowKey/WorkflowName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('WorkflowStepKey/SourceName','PbomItem',1,'WorkflowStepKey/SourceName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PbomKey/PbomName','PbomItem',1,'PbomKey/PbomName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PlannedQty','PbomItem',1,'PlannedQty');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Level','PbomItem',1,'Level');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Sequence','PbomItem',1,'Sequence');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('CheckList','1','CheckList',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('CheckListName','CheckList',1,'CheckListName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('CheckListDataCollection','CheckList',1,'CheckListDataCollection');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('CheckListDescription','CheckList',1,'CheckListDescription');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('CheckListItems','2','CheckListItems',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('CheckListItemName','CheckListItems',1,'CheckListItemName');



insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Customer','1','Customer',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('CustomerName','Customer',1,'CustomerName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AddressType','Customer',1,'AddressType');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AddressLine1','Customer',1,'AddressLine1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AddressLine2','Customer',1,'AddressLine2');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('City','Customer',1,'City');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('State','Customer',1,'State');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ZIP','Customer',1,'ZIP');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Country','Customer',1,'Country');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EmailId','Customer',1,'EmailId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PhoneNumber','Customer',1,'PhoneNumber');



insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Supplier','1','Supplier',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('SupplierName','Supplier',1,'SupplierName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AddressType','Supplier',1,'AddressType');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AddressLine1','Supplier',1,'AddressLine1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AddressLine2','Supplier',1,'AddressLine2');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('City','Supplier',1,'City');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('State','Supplier',1,'State');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ZIP','Supplier',1,'ZIP');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Country','Supplier',1,'Country');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EmailId','Supplier',1,'EmailId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PhoneNumber','Supplier',1,'PhoneNumber');



insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Manufacturer','1','Manufacturer',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ManufacturerName','Manufacturer',1,'ManufacturerName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AddressType','Manufacturer',1,'AddressType');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AddressLine1','Manufacturer',1,'AddressLine1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AddressLine2','Manufacturer',1,'AddressLine2');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('City','Manufacturer',1,'City');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('State','Manufacturer',1,'State');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ZIP','Manufacturer',1,'ZIP');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Country','Manufacturer',1,'Country');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EmailId','Manufacturer',1,'EmailId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PhoneNumber','Manufacturer',1,'PhoneNumber');



insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Transporter','1','Transporter',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('TransporterName','Transporter',1,'TransporterName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AddressType','Transporter',1,'AddressType');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AddressLine1','Transporter',1,'AddressLine1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AddressLine2','Transporter',1,'AddressLine2');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('City','Transporter',1,'City');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('State','Transporter',1,'State');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ZIP','Transporter',1,'ZIP');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Country','Transporter',1,'Country');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EmailId','Transporter',1,'EmailId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PhoneNumber','Transporter',1,'PhoneNumber');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('DataCollectionSet','1','DataCollectionSet',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('DcsName','DataCollectionSet',1,'DcsName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('DcsDescription','DataCollectionSet',1,'DcsDescription');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('DcsType','DataCollectionSet',1,'DcsType');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('ProcessDataSet','1','ProcessDataSet',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PdsName','ProcessDataSet',1,'PdsName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PdsDescription','ProcessDataSet',1,'PdsDescription');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PdsType','ProcessDataSet',1,'PdsType'); 
        
     
 

     
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('YCR','1','YCR',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('YcrName','YCR',1,'YcrName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('YcrDescription','YCR',1,'YcrDescription');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('YcrType','YCR',1,'YcrType'); 
      
 
	
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Abbreviation','1','Abbreviation',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AbbreviationName','Abbreviation',1,'AbbreviationName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AbbreviationDescription','Abbreviation',1,'AbbreviationDescription');

	
	
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('DataCollectionSetAttribute','3','DataCollectionSetAttribute',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('DcsKey','DataCollectionSetAttribute',1,'DcsKey');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AttributeName','DataCollectionSetAttribute',1,'AttributeName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AttributeType','DataCollectionSetAttribute',1,'AttributeType');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Length','DataCollectionSetAttribute',1,'Length');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Precision','DataCollectionSetAttribute',1,'Precision');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('LowerLimit','DataCollectionSetAttribute',1,'LowerLimit');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('UpperLimit','DataCollectionSetAttribute',1,'UpperLimit');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('DefaultValue','DataCollectionSetAttribute',1,'DefaultValue');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('ProcessDataSetAttribute','3','ProcessDataSetAttribute',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('DcsKey','ProcessDataSetAttribute',1,'DcsKey');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AttributeName','ProcessDataSetAttribute',1,'AttributeName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AttributeType','ProcessDataSetAttribute',1,'AttributeType');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Length','ProcessDataSetAttribute',1,'Length');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Precision','ProcessDataSetAttribute',1,'Precision');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('LowerLimit','ProcessDataSetAttribute',1,'LowerLimit');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('UpperLimit','ProcessDataSetAttribute',1,'UpperLimit');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('DefaultValue','ProcessDataSetAttribute',1,'DefaultValue');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PDSSet','ProcessDataSetAttribute',1,'PDSSet');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ProcessStep','ProcessDataSetAttribute',1,'ProcessStep');



insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('YCRAttribute','3','YCRAttribute',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('YcrName','YCRAttribute',1,'YcrName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AttributeName','YCRAttribute',1,'AttributeName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AttributeType','YCRAttribute',1,'AttributeType');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('IsCalculatedValue','YCRAttribute',1,'IsCalculatedValue');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Formula','YCRAttribute',1,'Formula');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Length','YCRAttribute',1,'Length');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Precision','YCRAttribute',1,'Precision');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('LowerLimit','YCRAttribute',1,'LowerLimit');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('UpperLimit','YCRAttribute',1,'UpperLimit');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('DefaultValue','YCRAttribute',1,'DefaultValue');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('YCRSet','YCRAttribute',1,'YCRSet');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ProcessStep','YCRAttribute',1,'ProcessStep');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('AttributeMap','3','AttributeMap',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('MapId','AttributeMap',1,'MapId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('UserAttribute','AttributeMap',1,'UserAttribute');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ApplicationAttribute','AttributeMap',1,'ApplicationAttribute');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ObjectType','AttributeMap',1,'ObjectType');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('LowerLimit','AttributeMap',1,'LowerLimit');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('UpperLimit','AttributeMap',1,'UpperLimit');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('DefaultValue','AttributeMap',1,'DefaultValue');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ColumnEditType','AttributeMap',1,'ColumnEditType');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Configuration','1','Configuration',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ConfigurationName','Configuration',1,'ConfigurationName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ConfigurationDescription','Configuration',1,'ConfigurationDescription');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ConfigurationStatus','Configuration',1,'ConfigurationStatus');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EnforceCertification','Configuration',1,'EnforceCertification');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ESignature','Configuration',1,'ESignature');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('NCR','Configuration',1,'NCR');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Email','1','Email',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EmailName','Email',1,'EmailName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('FirstName','Email',1,'FirstName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('LastName','Email',1,'LastName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EmailDescription','Email',1,'EmailDescription');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Equipment','1','Equipment',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EquipmentName','Equipment',1,'EquipmentName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EquipmentId','Equipment',1,'EquipmentId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Category/EquipmentCategoryName','Equipment',1,'Category/EquipmentCategoryName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EquipmentDescription','Equipment',1,'EquipmentDescription');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('EquipmentCategory','1','EquipmentCategory',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EquipmentCategoryName','EquipmentCategory',1,'EquipmentCategoryName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EquipmentCatgoryeDescription','EquipmentCategory',1,'EquipmentCatgoryeDescription');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Roles','1','Roles',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('RolesName','Roles',1,'RolesName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('RolesDescription','Roles',1,'RolesDescription');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('PackingMaterial','1','PackingMaterial',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PackingMaterialName','PackingMaterial',1,'PackingMaterialName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PackingMaterialDescription','PackingMaterial',1,'PackingMaterialDescription');




insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Rule','1','Rule',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('RuleName','Rule',1,'RuleName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('RolesDescription','Rule',1,'RuleDescription');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('RuleType','Rule',1,'RuleType');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Source','Rule',1,'Source');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Category','Rule',1,'Category');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Value','Rule',1,'Value');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Privileges','1','Privileges',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PrivilegesName','Privileges',1,'PrivilegesName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PrivilegesDescription','Privileges',1,'PrivilegesDescription');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Certification','1','Certification',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('CertificationName','Certification',1,'CertificationName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('CertificationDescription','Certification',1,'CertificationDescription');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Factory','1','Factory',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('FactoryName','Factory',1,'FactoryName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('FactoryDescription','Factory',1,'FactoryDescription');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('ExportHeader','4','ExportHeader',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ExportJobId','ExportHeader',1,'ExportJobId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('UserId','ExportHeader',1,'UserId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ExportJobStatus','ExportHeader',1,'ExportJobStatus');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ExportStartTime','ExportHeader',1,'ExportStartTime');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ExportCompleteTime','ExportHeader',1,'ExportCompleteTime');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('TotalRecordsExported','ExportHeader',1,'TotalRecordsExported');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ExportFile','ExportHeader',1,'ExportFile');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('ExportDetails','4','ExportDetails',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('DetailId','ExportDetails',1,'DetailId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('RecordId','ExportDetails',1,'RecordId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('RecordType','ExportDetails',1,'RecordType');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('GroupMembers','3','GroupMembers',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('MemberName','GroupMembers',1,'MemberName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('MemberType','GroupMembers',1,'MemberType');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('GroupName','GroupMembers',1,'GroupName');



insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Groups','3','Groups',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('GroupName','Groups',1,'GroupName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('GroupDescription','Groups',1,'GroupDescription');



insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Industry','1','Industry',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('IndustryName','Industry',1,'IndustryName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('IndustryDescription','Industry',1,'IndustryDescription');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Label','1','Label',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('LabelName','Label',1,'LabelName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('LabelDescription','Label',1,'LabelDescription');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('ImportHeader','4','ImportHeader',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ImportJobId','ImportHeader',1,'ImportJobId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('UserId','ImportHeader',1,'UserId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ImportJobStatus','ImportHeader',1,'ImportJobStatus');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ImportStartTime','ImportHeader',1,'ImportStartTime');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ImportCompleteTime','ImportHeader',1,'ImportCompleteTime');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('TotalRecordsImported','ImportHeader',1,'TotalRecordsImported');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ImportFile','ImportHeader',1,'ImportFile');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('ImportDetails','4','ImportDetails',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('DetailId','ImportDetails',1,'DetailId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('RecordId','ImportDetails',1,'RecordId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('RecordType','ImportDetails',1,'RecordType');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ImportType','ImportDetails',1,'ImportType');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Appsloginandlogouttime','5','Appsloginandlogouttime',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('SessionId','Appsloginandlogouttime',1,'SessionId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('UserId','Appsloginandlogouttime',1,'UserId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('CreationTime','Appsloginandlogouttime',1,'CreationTime');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('LastLoginTime','Appsloginandlogouttime',1,'LastLoginTime');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('LastLogoutTime','Appsloginandlogouttime',1,'LastLogoutTime');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Operation','1','Operation',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('OperationName','Operation',1,'OperationName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('OperationDescription','Operation',1,'OperationDescription');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('PageDetails','1','PageDetails',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PageDetailsName','PageDetails',1,'PageDetailsName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PageDetailsDescription','PageDetails',1,'PageDetailsDescription');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Category','PageDetails',1,'Category');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('URL','PageDetails',1,'URL');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Title','PageDetails',1,'Title');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Part','1','Part',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PartName','Part',1,'PartName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PartRevision','Part',1,'PartRevision');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PartDescription','Part',1,'PartDescription');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('TransactionId','Part',1,'TransactionId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ExpirationDate','Part',1,'ExpirationDate');
--insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('DefaultRouteId','Part',1,'DefaultRouteId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('UOM','Part',1,'UOM');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PartType','Part',1,'PartType');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('SpecificationName/SpecificationName','Part',1,'SpecificationName/SpecificationName');



insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Prefix','1','Prefix',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PrefixName','Prefix',1,'PrefixName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PrefixDescription','Prefix',1,'PrefixDescription');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PrefixTag','Prefix',1,'PrefixTag');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Specification','1','Specification',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('SpecificationName','Specification',1,'SpecificationName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('WorkFlowName/WorkflowName','Specification',1,'WorkFlowName/WorkflowName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('BomName/BomName','Specification',1,'BomName/BomName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PbomName/PbomName','Specification',1,'PbomName/PbomName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ProductionLineObject/ProductionLineName','Specification',1,'ProductionLineObject/ProductionLineName');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('UOM','1','UOM',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('UOMName','UOM',1,'UOMName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('UOMDescription','UOM',1,'UOMDescription');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Measurement','UOM',1,'Measurement');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('EProcedure','1','EProcedure',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EProcedureName','EProcedure',1,'EProcedureName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EProcedureType','EProcedure',1,'EProcedureType');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Operations/OperationName','EProcedure',1,'Operations/OperationName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Enforcement','EProcedure',1,'Enforcement');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('ProductionLine','1','ProductionLine',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ProductionLineName','ProductionLine',1,'ProductionLineName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ProductionLineDescription','ProductionLine',1,'ProductionLineDescription');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('ReasonCodes','1','ReasonCodes',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ReasonCodesName','ReasonCodes',1,'ReasonCodesName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ReasonCodesDescription','ReasonCodes',1,'ReasonCodesDescription');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Category','ReasonCodes',1,'Category');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Operations/OperationName','ReasonCodes',1,'Operations/OperationName');



insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('SamplingPlan','1','SamplingPlan',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('SamplingPlanName','SamplingPlan',1,'SamplingPlanName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EquipmentName/EquipmentName','SamplingPlan',1,'EquipmentName/EquipmentName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('SamplingMethod','SamplingPlan',1,'SamplingMethod');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('SamplingDCS/DcsName','SamplingPlan',1,'SamplingDCS/DcsName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('RecommendedSamplingSize','SamplingPlan',1,'RecommendedSamplingSize');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('SamplingStage','SamplingPlan',1,'SamplingStage');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('NumberOfSampling','SamplingPlan',1,'NumberOfSampling');



insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Table','6','Table',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('TableName','Table',1,'TableName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('TableDescription','Table',1,'TableDescription');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Purge','Table',1,'Purge');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('BackwordCompatability','Table',1,'BackwordCompatability');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('TableColumns','6','TableColumns',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ColumnName','TableColumns',1,'ColumnName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Viewable','TableColumns',1,'Viewable');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ColumnDescription','TableColumns',1,'ColumnDescription');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('WorkCenter','1','WorkCenter',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('WorkCenterName','WorkCenter',1,'WorkCenterName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('WorkCenterDescription','WorkCenter',1,'WorkCenterDescription');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('IsHeaderText','1','IsHeaderText',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('IsHeaderTextName','IsHeaderText',1,'IsHeaderTextName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('IsHeaderTextDescription','IsHeaderText',1,'IsHeaderTextDescription');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ProcessSet','IsHeaderText',1,'ProcessSet');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Workflow','1','Workflow',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('WorkflowName','Workflow',1,'WorkflowName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('WorkflowDescription','Workflow',1,'WorkflowDescription');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('WorkflowDetails','8','WorkflowDetails',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('SourceOperationName','WorkflowDetails',1,'SourceOperationName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('TargetOperationName','WorkflowDetails',1,'TargetOperationName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('SourceConnectType','WorkflowDetails',1,'SourceConnectType');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('TargetConnectType','WorkflowDetails',1,'TargetConnectType');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('SourceXPosition','WorkflowDetails',1,'SourceXPosition');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('SourceYPosition','WorkflowDetails',1,'SourceYPosition');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('WorkflowStep','2','WorkflowStep',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('WorkflowId','WorkflowStep',1,'WorkflowId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('SourceName','WorkflowStep',1,'SourceName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('RightMiddleReason','WorkflowStep',1,'RightMiddleReason');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('TopCenterReason','WorkflowStep',1,'TopCenterReason');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('WorkInstruction','1','WorkInstruction',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('WorkInstructionName','WorkInstruction',1,'WorkInstructionName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('WorkInstructionDescription','WorkInstruction',1,'WorkInstructionDescription');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('TransactionId','WorkInstruction',1,'TransactionId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('FileName','WorkInstruction',1,'FileName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('FileData','WorkInstruction',1,'FileData');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('FileType','WorkInstruction',1,'FileType');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Formula','1','Formula',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('FormulaName','Formula',1,'FormulaName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('FormulaDescription','Formula',1,'FormulaDescription');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Formula','Formula',1,'Formula');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('PackingMaterial','1','PackingMaterial',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PackingMaterialName','PackingMaterial',1,'PackingMaterialName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PackingMaterialDescription','PackingMaterial',1,'PackingMaterialDescription');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Capacity','PackingMaterial',1,'Capacity');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ContentUOM','PackingMaterial',1,'ContentUOM');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ContentType','PackingMaterial',1,'ContentType');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PMUOM','PackingMaterial',1,'PMUOM');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Quantity','PackingMaterial',1,'Quantity');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('isLabel','PackingMaterial',1,'isLabel');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('DesignerHierarchy','1','DesignerHierarchy',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('DesignerHierarchyName','DesignerHierarchy',1,'DesignerHierarchyName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('DesignerHierarchyDescription','DesignerHierarchy',1,'DesignerHierarchyDescription');



insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(1,'','BomItemName','BomItem',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(2,'','PlannedQty','BomItem',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(3,'','Level','BomItem',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(4,'','Sequence','BomItem',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(210,'','BomKey/BomName','BomItem',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(5,'','PartKey/PartName','BomItem',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(6,'','AlternatePartKey/PartName','BomItem',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(7,'','WorkflowKey/WorkflowName','BomItem',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(8,'','WorkflowStepKey/SourceName','BomItem',0,0,'',0,'','');

--delete from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" where "MapId"=5;
--delete from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" where "MapId"=6;
--delete from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" where "MapId"=7;
--delete from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" where "MapId"=8;

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(9,'','BomName','Bom',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(10,'','BomRevision','Bom',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(11,'','Source','Bom',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(12,'','UserId','ApplicationUser',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(13,'','FirstName','ApplicationUser',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(14,'','LastName','ApplicationUser',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(15,'','EmailId','ApplicationUser',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(16,'','CustomerName','Customer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(17,'','AddressType','Customer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(18,'','AddressLine1','Customer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(19,'','AddressLine2','Customer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(20,'','City','Customer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(21,'','State','Customer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(22,'','ZIP','Customer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(23,'','Country','Customer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(24,'','EmailId','Customer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(25,'','PhoneNumber','Customer',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(26,'','DcsName','DataCollectionSet',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(27,'','DcsDescription','DataCollectionSet',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(28,'','DcsType','DataCollectionSet',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(29,'','EquipmentName','Equipment',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(30,'','EquipmentDescription','Equipment',0,0,'',0,'','');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(31,'','FactoryName','Factory',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(32,'','FactoryDescription','Factory',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(33,'','GroupName','Groups',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(34,'','GroupDescription','Groups',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(35,'','OperationName','Operation',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(36,'','OperationDescription','Operation',0,0,'',0,'','');
            
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(37,'','PartName','Part',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(38,'','PartRevision','Part',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(39,'','PartDescription','Part',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(40,'','ExpirationDate','Part',0,0,'',0,'','');
--insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(41,'','DefaultRouteId','Part',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(42,'','ProductionLineName','ProductionLine',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(43,'','ProductionLineDescription','ProductionLine',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(44,'','WorkflowName','Workflow',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(45,'','WorkflowDescription','Workflow',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(46,'','WorkInstructionName','WorkInstruction',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(47,'','WorkInstructionDescription','WorkInstruction',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(48,'','TransactionId','WorkInstruction',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(49,'','FileName','WorkInstruction',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(50,'','FileData','WorkInstruction',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(51,'','FileType','WorkInstruction',0,0,'',0,'','');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(52,'','ApplicationAttribute','AttributeMap',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(53,'','UserAttribute','AttributeMap',0,0,'',1,'','');
		
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(54,'','TransactionId','ModelTransaction',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(55,'','TransactionName','ModelTransaction',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(56,'','MethodName','ModelTransaction',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(57,'','TransactionTime','ModelTransaction',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(58,'','InputParameters','ModelTransaction',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(59,'','ChangeDescription','ModelTransaction',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(60,'','ChangedBy','ModelTransaction',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(61,'','EntityName','ModelTransaction',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(62,'','EntityKey','ModelTransaction',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(63,'','CheckListName','CheckList',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(64,'','CheckListDataCollection','CheckList',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(65,'','CheckListDescription','CheckList',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(66,'','CheckListItemName','CheckListItems',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(67,'','CertificationName','Certification',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(68,'','CertificationDescription','Certification',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(69,'','PrivilegesName','Privileges',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(70,'','PrivilegesDescription','Privileges',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(72,'','RolesName','Roles',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(73,'','RolesDescription','Roles',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(74,'','ConfigurationName','Configuration',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(75,'','ConfigurationDescription','Configuration',0,0,'',0,'','');



insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(76,'','RuleName','Rule',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(77,'','RuleDescription','Rule',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(78,'','RuleType','Rule',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(79,'','Source','Rule',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(80,'','Value','Rule',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(81,'','EmailName','Email',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(82,'','FirstName','Email',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(83,'','LastName','Email',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(84,'','EmailDescription','Email',0,0,'',0,'','');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(85,'','PageDetailsName','PageDetails',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(86,'','PageDetailsDescription','PageDetails',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(87,'','Category','PageDetails',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(88,'','URL','PageDetails',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(89,'','Title','PageDetails',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(90,'','ReasonCodesName','ReasonCodes',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(91,'','ReasonCodesDescription','ReasonCodes',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(92,'','Category','ReasonCodes',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(93,'','Operations/OperationName','ReasonCodes',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(94,'','WorkCenterName','WorkCenter',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(95,'','WorkCenterDescription','WorkCenter',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(96,'','ConfigurationStatus','Configuration',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(97,'','EnforceCertification','Configuration',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(98,'','ESignature','Configuration',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(99,'','NCR','Configuration',0,0,'',0,'','');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(105,'','UOMName','UOM',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(106,'','UOMDescription','UOM',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(106,'','Measurement','UOM',0,0,'',0,'','');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(200,'','UOM','Part',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(201,'','PartType','Part',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(202,'','SpecificationName/SpecificationName','Part',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(203,'','SpecificationName','Specification',0,0,'',0,'','');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(204,'','WorkFlowName/WorkflowName','Specification',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(205,'','BomName/BomName','Specification',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(206,'','EProcedureName','EProcedure',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(207,'','EProcedureType','EProcedure',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(208,'','Operations/OperationName','EProcedure',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(209,'','Enforcement','EProcedure',0,0,'',0,'','');

delete from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" where "MapId"='208'
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(211,'','PrefixDescription','Prefix',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(212,'','PrefixName','Prefix',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(213,'','PrefixTag','Prefix',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(214,'','ProductionLineObject/ProductionLineName','Specification',0,0,'',0,'','');



insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(215,'','IndustryName','Industry',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(216,'','IndustryDescription','Industry',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(217,'','LabelName','Label',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(218,'','LabelDescription','Label',0,0,'',0,'','');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(219,'','SupplierName','Supplier',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(220,'','AddressType','Supplier',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(221,'','AddressLine1','Supplier',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(222,'','AddressLine2','Supplier',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(223,'','City','Supplier',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(224,'','State','Supplier',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(225,'','ZIP','Supplier',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(226,'','Country','Supplier',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(227,'','EmailId','Supplier',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(228,'','PhoneNumber','Supplier',0,0,'',0,'','');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(229,'','ManufacturerName','Manufacturer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(230,'','AddressType','Manufacturer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(231,'','AddressLine1','Manufacturer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(232,'','AddressLine2','Manufacturer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(233,'','City','Manufacturer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(234,'','State','Manufacturer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(235,'','ZIP','Manufacturer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(236,'','Country','Manufacturer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(237,'','EmailId','Manufacturer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(238,'','PhoneNumber','Manufacturer',0,0,'',0,'','');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(239,'','TransporterName','Transporter',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(240,'','AddressType','Transporter',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(241,'','AddressLine1','Transporter',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(242,'','AddressLine2','Transporter',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(243,'','City','Transporter',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(244,'','State','Transporter',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(245,'','ZIP','Transporter',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(246,'','Country','Transporter',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(247,'','EmailId','Transporter',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(248,'','PhoneNumber','Transporter',0,0,'',0,'','');




insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(249,'','SamplingPlanName','SamplingPlan',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(250,'','EquipmentName/EquipmentName','SamplingPlan',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(251,'','SamplingMethod','SamplingPlan',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(252,'','RecommendedSamplingSize','SamplingPlan',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(253,'','SamplingStage','SamplingPlan',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(254,'','NumberOfSampling','SamplingPlan',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(255,'','SamplingDCS/DcsName','SamplingPlan',0,0,'',0,'','');



insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(270,'','PdsName','ProcessDataSet',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(271,'','PdsDescription','ProcessDataSet',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(272,'','PdsType','ProcessDataSet',0,0,'',0,'','');



insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(276,'','EquipmentId','Equipment',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(277,'','Category/EquipmentCategoryName','Equipment',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(278,'','EquipmentCategoryName','EquipmentCategory',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(279,'','EquipmentCategoryDescription','EquipmentCategory',0,0,'',0,'','');


	
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(280,'','YcrName','YCR',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(281,'','YcrDescription','YCR',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(282,'','YcrType','YCR',0,0,'',0,'','');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(283,'','AbbreviationName','Abbreviation',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(284,'','AbbreviationDescription','Abbreviation',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(285,'','FormulaName','Formula',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(286,'','FormulaDescription','Formula',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(287,'','Formula','Formula',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(288,'','PackingMaterialName','PackingMaterial',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(289,'','PackingMaterialDescription','PackingMaterial',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(290,'','Capacity','PackingMaterial',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(291,'','ContentUOM','PackingMaterial',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(292,'','ContentType','PackingMaterial',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(293,'','PMUOM','PackingMaterial',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(294,'','Quantity','PackingMaterial',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(295,'','isLabel','PackingMaterial',0,0,'',0,'','');



insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(296,'','PbomName','Pbom',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(297,'','PbomRevision','Pbom',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(298,'','Source','Pbom',0,0,'',0,'','');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(299,'','PbomItemName','PbomItem',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(330,'','PlannedQty','PbomItem',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(331,'','Level','PbomItem',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(332,'','Sequence','PbomItem',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(333,'','PbomKey/PbomName','PbomItem',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(338,'','PartKey/PackingMaterialName','PbomItem',0,0,'',0,'','');
!--insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(335,'','AlternatePartKey/PartName','PbomItem',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(336,'','WorkflowKey/WorkflowName','PbomItem',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(337,'','WorkflowStepKey/SourceName','PbomItem',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(340,'','DesignerHierarchyName','DesignerHierarchy',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(339,'','DesignerHierarchyDescription','DesignerHierarchy',0,0,'',0,'','');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(340,'','ProjectName','Project',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(341,'','Description','Project',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(342,'','CustomerName','Project',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(343,'','AddressType','Project',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(344,'','StartDate','Project',0,0,'',0,'','');
!--insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(335,'','AlternatePartKey/PartName','PbomItem',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(345,'','CloseDate','Project',0,0,'',0,'','');

