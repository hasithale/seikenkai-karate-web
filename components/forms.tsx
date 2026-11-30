'use client';

import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { branches, classes, programs } from '@/lib/site';
import { submitInquiry } from '@/lib/submission';

type FieldName = 'fullName'|'birth'|'gender'|'guardian'|'phone'|'email'|'branch'|'classType'|'program'|'confirmed'|'subject'|'message';

function ageOn(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const now = new Date();
  const [year,month,day] = value.split('-').map(Number);
  const date = new Date(year,month-1,day);
  if (date.getFullYear()!==year || date.getMonth()!==month-1 || date.getDate()!==day || date>now) return null;
  const beforeBirthday = now.getMonth()+1<month || (now.getMonth()+1===month && now.getDate()<day);
  const age = now.getFullYear()-year-Number(beforeBirthday);
  return age<=120 ? age : null;
}

const rules = z.object({
  fullName:z.string().trim().min(1,'Enter your full name.'),
  phone:z.string().trim().refine(value => /^(?:0|\+94|0094)[1-9]\d{8}$/.test(value.replace(/[\s()-]/g,'')),'Enter a valid Sri Lankan phone number.'),
  email:z.string().trim().refine(value => !value || z.email().safeParse(value).success,'Enter a valid email address.'),
  birth:z.string(), gender:z.string(), guardian:z.string(), branch:z.string(), classType:z.string(),
  program:z.string(), confirmed:z.boolean(), subject:z.string(), message:z.string(),
});

function schema(registration: boolean) {
  return rules.superRefine((value, context) => {
    const error = (name: FieldName, message: string) => context.addIssue({code:'custom',path:[name],message});
    if (registration) {
      const age = ageOn(value.birth);
      if (age===null) error('birth','Enter a valid date of birth.');
      if (age!==null && age<18 && !value.guardian.trim()) error('guardian','Enter a parent or guardian name for students under 18.');
      if (!value.gender) error('gender','Select a gender option.');
      if (!branches.some(branch => branch.id===value.branch)) error('branch','Select a branch.');
      if (!classes.some(item => item.id===value.classType)) error('classType','Select a class type.');
      if (value.classType==='other' && !programs.other.some(([id])=>id===value.program)) error('program','Select a specific program.');
      if (!value.confirmed) error('confirmed','Confirm that the information is correct.');
    } else {
      if (!value.subject) error('subject','Select a subject.');
      if (!value.message.trim()) error('message','Enter your message.');
    }
  });
}

export function InquiryForm({kind, initial = {branch:'',classType:'',program:''}}: {kind: 'registration'|'contact'; initial?: {branch: string; classType: string; program: string}}) {
  const registration = kind==='registration';
  const pending = useRef(false);
  const [notice,setNotice] = useState('');
  const [failed,setFailed] = useState(false);
  const {register,control,handleSubmit,setValue,trigger,formState} = useForm<z.input<typeof rules>>({
    resolver:zodResolver(schema(registration)),
    mode:'onTouched',
    defaultValues:{ fullName:'',phone:'',email:'',birth:'',gender:'',guardian:'',branch:initial.branch,classType:initial.classType,program:initial.program,confirmed:false,subject:'',message:'' },
  });
  const classType = useWatch({control,name:'classType'});
  const birth = useWatch({control,name:'birth'});
  const age = ageOn(birth);
  const minor = age!==null && age<18;
  const errors = formState.errors;
  const busy = formState.isSubmitting;

  function attrs(name: FieldName) {
    return { ...register(name), id:kind+'-'+name, 'aria-invalid':Boolean(errors[name]), 'aria-describedby':errors[name]?kind+'-'+name+'-error':undefined };
  }
  function field(name: FieldName, label: string, input: ReactNode, required = false) {
    return <div className="field"><label htmlFor={kind+'-'+name}>{label}{required && <span aria-hidden="true"> *</span>}</label>{input}{errors[name] && <small id={kind+'-'+name+'-error'} className="error">{errors[name]?.message}</small>}</div>;
  }
  function person() {
    return field('fullName','Full Name',<input {...attrs('fullName')} autoComplete="name" required maxLength={120} placeholder="Enter full name"/>,true);
  }
  function phone() {
    return field('phone','Contact Number',<input {...attrs('phone')} type="tel" autoComplete="tel" required maxLength={25} placeholder="07X XXX XXXX"/>,true);
  }
  function email() {
    return field('email','Email Address (optional)',<input {...attrs('email')} type="email" autoComplete="email" maxLength={254} placeholder="name@example.com"/>);
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    pending.current = true;
    const data = new FormData(event.currentTarget);
    setNotice('');
    setFailed(false);
    void handleSubmit(async () => {
      try { setNotice(await submitInquiry(kind,data)); }
      catch { setFailed(true); setNotice('The demo could not be completed. Please try again.'); }
    })(event).finally(() => { pending.current=false; });
  }
  return <form className="card inquiry" noValidate onSubmit={submit} aria-busy={busy}>
    <p className="form-demo">Demo form. Details are used to validate the form in this session.</p>
    {registration ? <>
      <fieldset><legend><span>1</span> Student Details</legend><div className="form-grid">
        {person()}
        {field('birth','Date of Birth',<input {...attrs('birth')} type="date" onChange={event => {void register('birth').onChange(event); if (formState.touchedFields.guardian || formState.isSubmitted) void trigger('guardian');}} required/>,true)}
        {field('gender','Gender',<select {...attrs('gender')} required defaultValue=""><option value="">Choose an option</option><option>Female</option><option>Male</option><option>Other</option><option>Prefer not to say</option></select>,true)}
        <div className="field"><label htmlFor="student-age">Age</label><input id="student-age" value={age ?? ''} placeholder="Calculated from date of birth" readOnly/></div>
      </div></fieldset>
      <fieldset><legend><span>2</span> Contact Information</legend><div className="form-grid">
        {field('guardian',minor?'Parent or Guardian Name':'Parent or Guardian Name (if applicable)',<input {...attrs('guardian')} required={minor} maxLength={120} placeholder="Enter parent or guardian name"/>,minor)}
        {phone()}{email()}
      </div></fieldset>
      <fieldset><legend><span>3</span> Class & Branch Selection</legend><div className="form-grid">
        {field('branch','Select Branch',<select {...attrs('branch')} required defaultValue={initial.branch}><option value="">Choose a branch</option>{branches.map(branch => <option value={branch.id} key={branch.id}>{branch.name}</option>)}</select>,true)}
        {field('classType','Select Class Type',<select {...attrs('classType')} defaultValue={initial.classType} required onChange={event => {void register('classType').onChange(event);setValue('program','',{shouldValidate:formState.isSubmitted});}}><option value="">Choose a class type</option>{classes.map(item => <option value={item.id} key={item.id}>{item.title}</option>)}</select>,true)}
        {classType && programs[classType]?.length > 0 && field('program',classType==='other'?'Specific Program':'Specific Program (optional)',<select {...attrs('program')} defaultValue={initial.program} required={classType==='other'}><option value="">Choose a program</option>{programs[classType].map(([id,title]) => <option key={id} value={id}>{title}</option>)}</select>,classType==='other')}
      </div><div className="optional-days" role="group" aria-label="Preferred training days"><strong>Preferred Training Days (optional)</strong><div>{['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].map(day => <label key={day}><input type="checkbox" name="days" value={day}/> {day}</label>)}</div></div></fieldset>
      <fieldset><legend><span>4</span> Additional Information</legend><div className="field"><label htmlFor="experience">Previous Training Experience (optional)</label><input id="experience" name="experience" maxLength={180} placeholder="Tell us about previous training"/></div><div className="field"><label htmlFor="notes">Additional Notes (optional)</label><textarea id="notes" name="notes" maxLength={1000} rows={3}/></div>
        <label className="confirm"><input {...attrs('confirmed')} type="checkbox" required/> I confirm that the information provided is correct. *</label>{errors.confirmed && <small className="error" id="registration-confirmed-error">{errors.confirmed.message}</small>}
      </fieldset>
    </> : <>
      <h2>Send Us a Message</h2><div className="form-grid">{person()}{phone()}</div>
      {email()}
      {field('subject','Subject',<select {...attrs('subject')} defaultValue="" required><option value="">Select a subject</option>{['Class Inquiry','Registration Inquiry','Branch Information','General Inquiry','Other'].map(option => <option key={option}>{option}</option>)}</select>,true)}
      {field('message','Your Message',<textarea {...attrs('message')} rows={5} maxLength={2000} required placeholder="Type your message here"/>,true)}
    </>}
    <button className="button submit" type="submit" disabled={busy}>{busy?'Validating…':registration?'Submit Registration':'Send Message'} <span aria-hidden="true">→</span></button>
    <div className={failed?'status error':'status'} role={failed?'alert':'status'}>{notice}</div>
  </form>;
}
