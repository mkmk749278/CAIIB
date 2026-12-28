import re,glob,sys
Q="""Now the exam side of all this.
Let me ask you like an examiner.
Pick up your pen. Five answers, one line each.
The same things once more, in the words of the paper.
How would this look in the exam hall?
Now I ask, and you answer before I do.
Imagine the first screen of your exam.
Five marks are waiting here.
This is how it comes on the screen.
Quick answers now, one breath each.
Suppose the paper opens in front of you today.
Let us see what stayed with you.
Now without the story, only the facts.
Say each answer aloud, even on the bus.
Your turn. I keep it short, and so do you.
A small round of old questions.
These are real favourites of the examiners.
Let us earn some marks.
Now forget the branch for a minute. You are in the exam hall.
Five times the examiner knocks.
Try to be faster than me.
Past papers liked these points.
Now a few that cost no time, if you know them.
You have the picture. Here is what they make of it in the paper.
What could they ask from all this? Five things.
Cover your notes for these.
Ready for the short questions?
In the exam you get less than a minute for one. Let us try.
Here the paper likes to catch people.
Let me play the examiner.
If you can do these five, this part is safe.
Now the questions that others got in the exam.
Take these five as a warm-up for the real day.
One line of question, one line of answer.
Don't write, just answer.
Here is what you came for, the marks.
We go through it once at exam speed.
I give you the question, you give me the word.
Let us make sure these marks are yours.
Five little ones, straight to the point.""".split('\n')
R="""Without looking back.
Now you tell me.
What do you still know?
Close your notes for this.
Three things you should take home today.
Tell me from your head.
Let me hear it from you.
Try it with your eyes shut.
Say it as you would say it to a colleague.
And what is in your head now?
Three last things from you.
You go home with three answers.
Now the other way round, you explain and I listen.
Look away from the screen for this.
Let us see what is left when the notes are shut.
Tell me, as if I had missed this class.
Can you still say it?
Three questions, no notes.
Before you go, tell me this much.
Now you are the teacher.
Do you have it without the board?
Take a breath and think back.
One more look inside your own head.
This much you should know in your sleep.
Think back to the start of the class.
Now it is only you and your memory.""".split('\n')
T=["Three.","Three.","Three.","","The last one.","Three.","And three.","","Now the third.","Three.","One more.","And number three."]
AF=["Your turn,","Now you alone,","Now try yourself","Now you do the work,","See how you do","And now you,","Now you work it out,","This time you decide,","Now let us test you","Same rules, new faces,","Now show what you can do"]
def order(fs): return sorted(fs,key=lambda f:(f.split('/')[-3],int(re.sub(r'\D','',f.split('/')[-2]) or 99),f))
s=sys.argv[1]; go='go' in sys.argv; cnt=0; show=[]
for i,f in enumerate(order(glob.glob(f'course/jaiib/{s}/*/*/script_class.md'))):
    t=o=open(f).read(); c=f.split('/')[-2]
    def sub(pat,fn):
        global t
        L=t.split('\n')
        for j,l in enumerate(L):
            if re.match(r'N\w+ · ',l):
                n=re.sub(pat,fn,l)
                if n!=l: show.append((c,l[:130],n[:130])); L[j]=n
        t='\n'.join(L)
    if s=='rbwm':
        sub(r"(?:Five from the paper|Five questions from past papers now|(?:Now )?[Ll]et us take five questions,? (?:of the kind that comes? in the paper|the way the paper asks them)|Now five quick questions, the way the exam asks them|And now five short ones, as they come in the exam|Now five questions, the way the paper asks them|Now (?:let's|let us) try five (?:exam-style questions|questions like the ones in the paper)|And now five short exam-style questions to lock this in|Now for five questions (?:like the ones|of the kind that come) in the paper)\. (?=One\.)",lambda m:Q[i*7%len(Q)]+' ')
        sub(r"(?:,? so let us check|(?:\.|^) ?Before we finish, let us check) three things from memory\. (?=One\.)",lambda m:'. '+R[i*5%len(R)]+' ')
        sub(r"^(N\w+) · Before we finish, let us check three things from memory\. (?=One\.)",lambda m:f'{m[1]} · '+R[i*5%len(R)]+' ')
        sub(r"(?<=[.?!] )And the last one\. ",lambda m:(T[i%len(T)]+' ') if T[i%len(T)] else '')
    if s=='ppb':
        sub(r"(?:Five from the paper(?: now)?|(?:Now f|F|And f)ive short ones,? (?:as the paper asks them|in the words of the paper)|Here are five,? (?:just )?as the paper asks them)\. (?=One\.)",lambda m:Q[(i*7+3)%len(Q)]+' ')
        sub(r"(?:Five from the paper(?: now)?)\.$",lambda m:Q[(i*7+3)%len(Q)])
    if s=='afm':
        sub(r"(five questions), the way the paper asks them\. ",r"\1. ")
        sub(r"(Five questions), the way the paper asks them\. ",r"\1. ")
        sub(r"Now let us test you,?(?= )",lambda m:AF[i*3%len(AF)])
    if t!=o:
        cnt+=1
        if go: open(f,'w').write(t)
import random; random.seed(3); print(s,cnt,len(show)); [print(*x,sep='\n   ') for x in random.sample(show,min(len(show),int(sys.argv[-1]) if sys.argv[-1].isdigit() else 14))]
